import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  appType: 'mpa',
  plugins: [react()],
  build: { rollupOptions: { input: ['index.html', 'servicos.html', 'problemas.html'] } },
})
