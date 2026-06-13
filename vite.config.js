import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import anthropicProxy from './server/anthropicProxy.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), anthropicProxy()],
})
