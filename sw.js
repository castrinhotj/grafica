/* Service worker do preview da Gráfica Modelo.
   Habilita a instalação (PWA). NÃO faz cache — sempre busca da rede,
   para o cliente ver sempre a versão publicada mais recente. */
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){ e.respondWith(fetch(e.request)); });
