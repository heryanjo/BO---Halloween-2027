import {defineConfig} from 'vite'

const base = process.env.GITHUB_ACTIONS ? '/BO---Halloween-2027/' : '/'

export default defineConfig({
  base,
  plugins: [{
    name: 'local-artwork-base',
    transform(code, id) {
      if (base !== '/' && /\/src\/.*\.js$/.test(id.replaceAll('\\', '/'))) {
        return code.replaceAll('/assets/', base + 'assets/')
      }
    },
  }],
})
