// Used for production builds (ng build)
export const environment = {
  production: true,
  apiUrl: 'https://YOUR-API-DOMAIN/api/v1', // replace when the API is deployed

  // Real-time chat (Laravel Reverb behind Nginx on 443). The KEY is public; never put the SECRET here.
  // A host without WebSockets: set enabled to false and the chat polls the API instead.
  realtime: {
    enabled: true,
    key: 'YOUR-REVERB-APP-KEY', // REVERB_APP_KEY on the server
    host: 'YOUR-API-DOMAIN',
    port: 443,
    scheme: 'https' as 'http' | 'https',
  },
};
