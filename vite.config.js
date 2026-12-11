import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: 'https://api.restcountries.com',
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api/, '/countries/v5'),
          configure: proxy => {
            proxy.on('proxyReq', request => {
              request.setHeader(
                'Authorization',
                `Bearer ${env.REST_COUNTRIES_API_KEY}`
              )
            })
          }
        }
      }
    }
  }
})
