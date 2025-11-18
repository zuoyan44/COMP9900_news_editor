// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        editor: path.resolve(__dirname, 'editor/EditorMain.jsx'),
        embed: path.resolve(__dirname, 'embed/EmbedMain.jsx')
      },
      output: {
        entryFileNames: '[name].js',
      }
    }
  }
})
