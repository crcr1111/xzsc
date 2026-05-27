import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// 👇 关键：需要引入 path 模块
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  // 👇 这里配置别名
  resolve: {
    alias: {
      // @ 指向 src 文件夹
      '@': path.resolve(__dirname, './src')
    }
  }
})