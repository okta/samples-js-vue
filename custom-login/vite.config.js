import { existsSync, readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Read environment variables from "testenv" in the parent directory (samples-js-vue).
// Values in testenv override variables that are already set in the environment.
const TESTENV = new URL('../testenv', import.meta.url)
if (existsSync(TESTENV)) {
  Object.assign(process.env, parseEnv(readFileSync(TESTENV, 'utf8')))
}

// Only these values are exposed to the app. They are inlined into the bundle,
// so never expose all of process.env.
const ISSUER = process.env.ISSUER
const CLIENT_ID = process.env.CLIENT_ID || process.env.SPA_CLIENT_ID
for (const [key, value] of Object.entries({ ISSUER, CLIENT_ID })) {
  if (!value) {
    throw new Error(`Environment variable ${key} must be set. See README.md`)
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [vue()],
  // Production builds are served from /custom-login (see ../heroku/server.js)
  base: mode === 'production' ? '/custom-login/' : '/',
  define: {
    'import.meta.env.ISSUER': JSON.stringify(ISSUER),
    'import.meta.env.CLIENT_ID': JSON.stringify(CLIENT_ID),
    'import.meta.env.USE_INTERACTION_CODE': JSON.stringify(process.env.USE_INTERACTION_CODE === 'true'),
    'import.meta.env.OKTA_TESTING_DISABLEHTTPSCHECK': JSON.stringify(process.env.OKTA_TESTING_DISABLEHTTPSCHECK === 'true'),
  },
  server: {
    // The Okta app's redirect URIs and the E2E tests expect port 8080
    port: 8080,
    strictPort: true,
  },
}))
