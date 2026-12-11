// Used while developing (ng serve)
export const environment = {
  production: false,
  apiUrl: 'http://127.0.0.1:8000/api/v1',

  // Real-time chat (Laravel Reverb). Start it with: php artisan reverb:start --debug
  // The KEY is public (it only names the app). The SECRET stays on the server, never here.
  realtime: {
    enabled: true, // false = no WebSocket at all, the chat polls the API instead
    key: 'lulwuqvdfdteblb1gdo6', // REVERB_APP_KEY in scott-shop-api/.env
    host: '127.0.0.1',
    port: 8080,
    scheme: 'http' as 'http' | 'https',
  },
};
