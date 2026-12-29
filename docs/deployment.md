# Putting the shop (Angular) online: direct links

## The problem

The shop is one page: `index.html`. Addresses like `/faq`, `/cart` or `/product/oxford-shirt` are not
files on the server. Angular reads the address and shows the right page.

Clicking a link inside the shop always works. But when someone **refreshes** `/faq`, or opens it from a
bookmark or an email, the browser asks the **server** for a file called `faq`. There is no such file, so
the server answers "404 Not Found".

## The rule

> If the requested file exists, send it. If not, send `index.html`.

Upload everything inside `dist/ng_web/browser/` (made by `npx ng build`), then set the rule on your server.

### nginx

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/scott-shop/browser;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # A missing script, style or picture must stay a real 404, not the shop page
    location ~* \.(js|css|map|png|jpe?g|svg|webp|ico|woff2?|json)$ {
        try_files $uri =404;
    }
}
```

### Apache

Put this in a file called `.htaccess`, next to `index.html` (needs `mod_rewrite` and `AllowOverride All`):

```apache
RewriteEngine On
# A missing script, style or picture must stay a real 404, not the shop page
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule \.(js|css|map|png|jpe?g|svg|webp|ico|woff2?|json)$ - [R=404,L]
# Files that exist are sent as they are; everything else gets the shop page
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```

### Other hosts

Most hosts for static sites have the same setting. Look for "single-page app", "SPA fallback" or
"rewrite all to index.html" in their help pages.

### If the API is on the same domain

The rule must not catch the API. Keep `/api`, `/storage` and `/broadcasting` for Laravel, or put the API on its own
domain (for example `api.your-domain.com`), which is simpler.

## How to check it

Open these on the real domain, and refresh each one:

1. `/faq`: the page "Questions and answers".
2. `/product-page`: the product list.
3. `/no-such-page`: the shop's own "We could not find that page".
4. `/no-such-file.js`: a plain 404 from the server.

An unknown address such as number 3 is answered with status 200, because the server cannot know which
pages Angular has. That is normal for this kind of shop.
