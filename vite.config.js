import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' para que funcione en cualquier hosting (subcarpeta, artifact, Netlify, Vercel)
export default defineConfig({ plugins: [react()], base: './' })
