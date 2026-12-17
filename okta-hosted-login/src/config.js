// Defined in vite.config.js
const CLIENT_ID = import.meta.env.CLIENT_ID
const ISSUER = import.meta.env.ISSUER
const OKTA_TESTING_DISABLEHTTPSCHECK = import.meta.env.OKTA_TESTING_DISABLEHTTPSCHECK

// Vite's `base` without the trailing slash: '' in development, '/okta-hosted-login' in production
const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '');
const REDIRECT_URI = `${window.location.origin}${BASENAME}/login/callback`;

export default {
  oidc: {
    clientId: CLIENT_ID,
    issuer: ISSUER,
    redirectUri: REDIRECT_URI,
    scopes: ['openid', 'profile', 'email', 'offline_access'],
    pkce: true,
    testing: {
      disableHttpsCheck: OKTA_TESTING_DISABLEHTTPSCHECK
    }
  },
  resourceServer: {
    messagesUrl: 'http://localhost:8000/api/messages'
  },
  app: {
    basename: BASENAME
  }
}
