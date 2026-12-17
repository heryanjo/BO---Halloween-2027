param(
    [ValidateSet('Inspect','EnablePages','Runs','Pages','MakePublic')]
    [string]$Action = 'Inspect'
)
$ErrorActionPreference = 'Stop'
$credentialText = "protocol=https`nhost=github.com`n`n" | git credential fill
if ($LASTEXITCODE -ne 0) { throw 'GitHub credential helper unavailable.' }
$credential = @{}
foreach ($line in $credentialText) {
    $parts = $line -split '=', 2
    if ($parts.Length -eq 2) { $credential[$parts[0]] = $parts[1] }
}
if (-not $credential.password) { throw 'No GitHub credential available.' }
$headers = @{
    Authorization = "Bearer $($credential.password)"
    Accept = 'application/vnd.github+json'
    'X-GitHub-Api-Version' = '2022-11-28'
    'User-Agent' = 'Hollowverse-Pages-Deployment'
}
$api = 'https://api.github.com/repos/heryanjo/BO---Halloween-2027'
switch ($Action) {
    MakePublic {
        $repo = Invoke-RestMethod $api -Headers $headers -Method Patch -ContentType 'application/json' -Body '{"private":false}'
        $repo | Select-Object full_name,private,html_url
    }
    Inspect {
        $repo = Invoke-RestMethod $api -Headers $headers
        [pscustomobject]@{name=$repo.full_name;private=$repo.private;branch=$repo.default_branch;pages=$repo.has_pages}
    }
    EnablePages {
        try {
            $page = Invoke-RestMethod "$api/pages" -Headers $headers
            if ($page.build_type -ne 'workflow') {
                $page = Invoke-RestMethod "$api/pages" -Headers $headers -Method Put -ContentType 'application/json' -Body '{"build_type":"workflow"}'
            }
        } catch {
            if ([int]$_.Exception.Response.StatusCode -ne 404) { throw }
            $page = Invoke-RestMethod "$api/pages" -Headers $headers -Method Post -ContentType 'application/json' -Body '{"build_type":"workflow"}'
        }
        $page | Select-Object html_url,status,build_type
    }
    Runs {
        $result = Invoke-RestMethod "$api/actions/runs?per_page=3" -Headers $headers
        $result.workflow_runs | Select-Object id,status,conclusion,html_url,head_sha
    }
    Pages {
        Invoke-RestMethod "$api/pages" -Headers $headers | Select-Object html_url,status,build_type
    }
}
