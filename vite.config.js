// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// [https://vitejs.dev/config/](https://vitejs.dev/config/)
export default defineConfig({
  // 這是 GitHub Pages 部署的關鍵（填入 repo 名稱）
  base: '/tina-portfolio/',
  plugins: [react()],
})