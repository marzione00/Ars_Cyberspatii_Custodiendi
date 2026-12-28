// The site without a network. The whole site is small: this worker keeps a copy of every file when it is installed, and
// from then on answers with the copies, so that a page and its modules always belong to the same release.
//
// A new release arrives with a new number: the browser downloads it beside the old one, which goes on serving the open
// pages, and uses it when they have all been closed.
const VERSION = '0.8.0';
const PREFIX = `cyberspatii-custodiendi ${new URL(self.registration.scope).pathname} `;
const NAME = PREFIX + VERSION;
const SCOPE = self.registration.scope;

/** The name of a file in the table: without query and fragment, the folder standing for its page. */
function nameOf(address) {
  const url = new URL(address);
  return decodeURIComponent((url.origin + url.pathname).slice(SCOPE.length)).replace(
    /(^|\/)$/,
    '$1index.html',
  );
}
async function genuine(name, response) {
  const digest = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer());
  return btoa(String.fromCharCode(...new Uint8Array(digest))) === SUMS[name];
}
async function keep(cache, name) {
  const address = new URL(name, SCOPE).href;
  const response = await fetch(address, { cache: 'reload' });
  if (!response.ok || !(await genuine(name, response))) throw Error('File inatteso: ' + name);
  await cache.put(address, response.clone());
  return response;
}
/** The copy of a file. One that has been changed, or removed by the browser, is downloaded again. */
async function copyOf(name) {
  const cache = await caches.open(NAME);
  const address = new URL(name, SCOPE).href;
  const stored = await cache.match(address);
  if (stored && (await genuine(name, stored))) return stored;
  return keep(cache, name);
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(NAME).then(cache => Promise.all(Object.keys(SUMS).map(name => keep(cache, name)))),
  );
});
self.addEventListener('activate', event => {
  const old = key => key.startsWith(PREFIX) && key !== NAME;
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(old).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(SCOPE)) return;
  const name = nameOf(request.url);
  if (!Object.hasOwn(SUMS, name)) return;
  event.respondWith(copyOf(name).catch(() => fetch(request)));
});

// SHA-256 of every file of the site, written by tools/verify_release.py. The caches of the browser are shared by all the
// sites of the same origin: a copy is served only if it is still the file of this release.
// prettier-ignore
const SUMS = {
  'assets/common/background.js': 'we5dhEslFu+YaGoA0OtHrIK8gOO1cKBBqIEqCZMkqtM=',
  'assets/common/dom.mjs': 'I7EjxDcedJIYgZRAJ93gy1lsfkTJQ4+Z94qU42x21nE=',
  'assets/common/fonts.css': 'KXa/oRDdfMDQxs9zbfwANS9o4ZanEdovZaTrA6Ymb3Y=',
  'assets/common/guard.js': 'tVWfoXbOSURsnwxpm+jHJBrKodiOsyfMBf+CckAT2FI=',
  'assets/common/i18n.mjs': 'tPXgcj8evIgQcjM0IZzOckWo7h9G7vo1SR92VPiZsjY=',
  'assets/common/markdown.mjs': '25bAHdqje+udpyNPePWOs1f8U+mwBktEBHCZf2tMgEw=',
  'assets/common/math.mjs': 'l2n8ZO4fNGcWfBa5u4XM1VoGYkyqBmPXMgCU5hH05fg=',
  'assets/common/numbers.mjs': '4h+Mce5Zn5NvSMjN5OND0l234YnHW3iVIUoiN8cqhj4=',
  'assets/common/offline.mjs': 'RfijYYA/37Ygju1fI1a23AldnG3mceI7LB+V/+1alJ8=',
  'assets/common/portal.mjs': 'IauB0DP8ViWzvf18y2DxCv7F4OrI9MQf/Bm+ntcNt18=',
  'assets/common/program.mjs': 'EXC+080+UW2UjU4TYXE+4EmFE58BdEdb6OfXyyxLwXQ=',
  'assets/common/signature.css': 'uzXp3vlD1K7xhIdoVG53FwPTgDZ+7+zzlaVkLKBLkbA=',
  'assets/common/texts-en.mjs': 'zbhxVermanigh/hCeH6xteUV1abDJSqDF1VYm4f2pa4=',
  'assets/common/theme-button.mjs': 'h/0+v+xLKrMiSu+puNlCN5MP8o4pWf4qrUieYpc4tB0=',
  'assets/common/theme-page.mjs': 'tDp/vFcWiFwBxtNg0E9ZQLo10rl2mYcZFk6RDPN1DAg=',
  'assets/common/theme.css': 'GkFT8UNjt5iUzFwTszEzhCNKI5undwx9v3LUhJ5OWnQ=',
  'assets/common/theme.js': 'M9Pt259ab4amaIw/JtttGQp9ki4p/J2SklOvoUf9cik=',
  'assets/common/timeline.mjs': 'B/mQ9xEv2Z1q3NXjNwJmnH2W0sdQaRgtblElxYUyA5k=',
  'assets/figures/engine/player.mjs': 'm5pLtcO2jElCOkTlHgzP5/uYGNc0DtBOVLbtM4Wxod0=',
  'assets/figures/engine/scene.mjs': 'at7gqSTq7EnAq5F5dpYNrdhfxlTi7nfKtTWfjiU7Xeg=',
  'assets/figures/engine/space.mjs': '4GdEP1w/ui22/Cg/tAGtCyzdWsmkMsw6JXXUZozakyA=',
  'assets/figures/figures.css': 'P1DPVRQXUTK0DnaR6bgwY5I18gEhkNIctzPbiymABTQ=',
  'assets/figures/index.mjs': 'zRT1sG4YKG5SxtgNshZ/ocHN4W/OnorJjpLfauntWHQ=',
  'assets/figures/models/lattice.mjs': 'PJ1kH9giDlESWkBEdP6qAh8v560lBuOsLs9brELGS4I=',
  'assets/figures/models/policies.mjs': 'maNGUkpMpyS4pS4wOcG8VdIC07ivBvcQIakAE2+CgHU=',
  'assets/figures/models/systemz.mjs': 'hGcmq2Hd64Dr9Z1fGKMe7L+OqZ1Ng5+KrmoqVj3JCsw=',
  'assets/figures/models/turing.mjs': 'laHN1W+zPCzuwg99BjbY7USDnFwpcHY4EHeHDsYViYI=',
  'assets/figures/models/twins.mjs': 'FMEKpyuv4nLPZb5RHyORfoSGDcLOsEZatEb0bjp0tv0=',
  'assets/figures/protocols/middle.mjs': '1L4+sGxNx1CBeHz/m431g3JBBSHneTvhpeYZSDXsIqE=',
  'assets/figures/protocols/relay.mjs': 'ziFVi/wHLEpl0tGajoeeuhzhomHOYA8c1wL8lFbzSgQ=',
  'assets/figures/protocols/ticket.mjs': 'M3GmKOKvhvxcdeJyce8YBi9DzVF8Ja1YlrLge4brg/E=',
  'assets/fonts/LICENZA-Chakra-Petch.txt': 'jzLJbqRlxZFkiYRTYSOLMbNlQUIovC5OReOumLodMRo=',
  'assets/fonts/LICENZA-IBM-Plex-Mono.txt': 'I7Cp0MbT8UCgt35IPFz6a7pXQyXvXLGJ7Z8v7EiEUz8=',
  'assets/fonts/LICENZA-IBM-Plex-Sans.txt': '0Cg2I+9X5yL9DraIqAQViWcMYIq3gM02EtBrpvFT0/0=',
  'assets/fonts/chakra-petch-600.woff2': 'pYiGlunrG0u77MjrOSK4Np9J1L3bciY+Azy9F/OZvnY=',
  'assets/fonts/chakra-petch-700.woff2': 'zlCV3ByyAKqpOeOAZ6BncBjRDp8m7DjNzxVXrFJPx3U=',
  'assets/fonts/ibm-plex-mono-400.woff2': 'CJSfco3FLVKOabFmfRXImlaGpO6aKW/5CYOYX5nDgPc=',
  'assets/fonts/ibm-plex-mono-500.woff2': 'AdKFRHQJyKWIaSFiQ5oDi4y9eHEwnuICZ7DS2RxujiI=',
  'assets/fonts/ibm-plex-mono-600.woff2': 'DR8LjQciIk4y6fKCYb3IbHkRW+c0RK5ezrc5dqG834M=',
  'assets/fonts/ibm-plex-sans-400.woff2': 'O2RpkdMAVak6TsxJlxPUNHlTp0qUfsq0NatyBwy9qw4=',
  'assets/fonts/ibm-plex-sans-600.woff2': 'iWCFHWkcBU7TjiWb3PGmGQ0Ve0ID7VuzLGMqhj+47C8=',
  'assets/home/home.css': 'TQtUXwxdsh8xkfnxr72GZ9pCpRfOitqa4d9XjrxuV1Y=',
  'assets/home/home.mjs': 'U7NCe85YvyL5prnBRdPlKgSMjD62D7K8U/J5+WnPKGk=',
  'assets/images/icon-192.png': 'wUVoSrwUBgpmFey+tXLcxqzeJM6c6X9ojO69alAWwVQ=',
  'assets/images/icon-512.png': 'QHGsxL2SMBa/U8OQQ3+J/uSTsrxHIzB080hwkNrdqVI=',
  'assets/images/mark.svg': '++4HINbdJnFY6Yzakfr1P8leX/HdPtvtohyi90VRvtQ=',
  'assets/images/symbols.svg': '2wPfNO9mJmJrZqdV2bSztq75VG1q/tkmAr2txt48BiI=',
  'assets/lab/languages/index.mjs': 'APw/sI/WzdfRrhsPmnsAo5x4dEyiM9hnRz0px9G137A=',
  'assets/lab/languages/permissions.mjs': 'G9FHOd+OAMi+y7UTaQopFT9OfjC6LiM7HagL2heIqRE=',
  'assets/lab/languages/protocols.mjs': 'o0e8yhiw3zB+3lVdEKWN2/Wsu7InwUko+3rCiKZpkUs=',
  'assets/lab/languages/story.mjs': 'laTh+1MENaB1y5MazvmsGUl0XeU+XRLM+AmV2Bo+Y8k=',
  'assets/lab/lessons/check.mjs': 'ugbEXFF3+vhs1xRFDcv/aEJMuI06FPxpkQqj1PG6b5s=',
  'assets/lab/lessons/colours.mjs': 'I+3bYcMHEMxdI2CftwCI1uWU0hEwElx07xYBMxHB3wM=',
  'assets/lab/lessons/lessons.css': 'cTJJBBQOWX8XkQX8Ai2gcTvJnOqN2Y34f9WgMzoB218=',
  'assets/lab/lessons/notes.mjs': 'g98gvqHtBiahgZzfagTKeGlWjO1CzjiOSu0zkWzIYmc=',
  'assets/lab/lessons/read.mjs': 'BYcxItzepdBgy2KkR+U3l/hzuW7C8EVYUwbHVpJFcwU=',
  'assets/lab/lessons/study.mjs': 'YX/o5UosqxPMzYWjPJ6WtUH0Ml5Osk7iFaoVT2bpvzw=',
  'assets/lab/modules.mjs': 'l7ucYo8GpLNEVbqigvsjSrVq7e8FFeDx9HUUGl7AB0k=',
  'assets/lab/page/editor.mjs': 'Fr7IX6jXqzSIWzD8uuf8x9P7HXlOkTOu8K96skdH3nI=',
  'assets/lab/page/guide.mjs': 'WvKSn5CkgiD8Stp+C/8yGkJR8vCcCPlNWnGwJe5F1pY=',
  'assets/lab/page/lab.css': 's8JMLIaXCKr4UsFYRJMsrocoeJpxj4s/KR7i/C6AOYc=',
  'assets/lab/page/layout.mjs': 'kfalSXq9fGIzIddmtZHc2Iw/a+96xbwd0b5a6oFkZSA=',
  'assets/lab/page/main.mjs': 'uvDlTfCjKombmNyaMKsZBla4HuZgyunklujP7b0ECDY=',
  'assets/lab/page/run.mjs': 'EKfJgyA/vSCBD4T9oMhYL8+XYahL8k44tiPgr9GwBSg=',
  'assets/lab/page/sharing.mjs': 'mLWOXEV4BOfehsHxb0eMrAJ/+8zAckQxYx7IXS/49/c=',
  'assets/lab/page/state.mjs': 'Y3+XtinRC40eG43T+nKqdiYkKNoSuRZHUppqdkwrLTE=',
  'assets/lab/page/steps.mjs': 'VEx35yqfgy3pljL8fZbr5vhpdiEFsA8bcP5xByft8fE=',
  'assets/lab/views/beliefs.mjs': 'CkmalK0gFlhg56/osKu9hFlew1IKAA85N+0wgvrdn/A=',
  'assets/lab/views/claims.mjs': 'Wl6JFVKz/2XZbZ8q4eOuAfv2HP6zTwXjvxklALh5Z2c=',
  'assets/lab/views/commands.mjs': 'HZlfAvFygEpwlXwg5pccE/Oi2pTd9kTujZ3mqBqUQMk=',
  'assets/lab/views/deduction.mjs': 'eXuwNTXoVF3sJddkalIcMLp7AZUnED/gFgiZHeM9Y8Y=',
  'assets/lab/views/knowledge.mjs': 'GqU+3M9voVHmriIMnJEUe2jFJupxaXYT330DWUcJNok=',
  'assets/lab/views/matrix.mjs': '98+Ox6oX5m6Ddz+pZnw6WL9O+xRy1KJXNl2rUulqU74=',
  'assets/lab/views/properties.mjs': 'vh9HTgabtYtjLg+rEcOOkNQXemvbyzjxuPUEW4NT/Qo=',
  'assets/lab/views/views.css': 'uV++tViy2+rx+c9SM25jNnR8dvo8dbSTW9OnC8vXrKg=',
  'assets/models/access.mjs': 'VqFeNxuUjEr0kqGDwOopztsQEMNnR63OOSK5rl6qjXY=',
  'assets/models/integrity.mjs': 'k02bYfcczz+1slOjI7gAKiALkDzP10R68lmcPJAHCdA=',
  'assets/models/interference.mjs': 'Ujnp6fd/R2GlGATCb3g9MYu6K9jSIJKgcA0IhBXhimk=',
  'assets/models/levels.mjs': '2kcIL3u+jTEjb258RfRdX+6I43002H1Fd5Nf2qgtlUA=',
  'assets/models/turing.mjs': 'Q0fHFhh1g9mAYjEyRZtcfgvhba5nDAxlEbY/xy+CTeU=',
  'assets/permissions/compile.mjs': '+Kq2qovnYtfB7yGiDTtPw3U6zKcSzqXBSUVnJXBjQ6o=',
  'assets/permissions/drawing.mjs': 'oQVowWYZEBJjdtMHuTI7rVmp+bFHf+SnNrTPjuEQE04=',
  'assets/permissions/run.mjs': 'UW/IaWwBYQzxnbTbcf3+BlP1WToxXIRqRYW09052uxw=',
  'assets/permissions/search.mjs': 'tdyRlSuHz0YCcBiTs5QZPcdWY0g9dw2q6sXt2lpXs34=',
  'assets/protocol/compile.mjs': '3i6rMpPutmhO9J28moLONMNX5F1TOvt+QdZT650VWRM=',
  'assets/protocol/drawing.mjs': 'xuoWlHHTCdvAAskq5QxJ/xLYvk3mDv5fICC4GA0so98=',
  'assets/protocol/knowledge.mjs': 'zQDHx4yMSuCcynY93yyMtuJsYx+KWAfo/JB52X/PBOk=',
  'assets/protocol/roles.mjs': 'IZAjHwr4QlHB2kmphXzQGvj/WBeFiXwkuc4kKmCLWA8=',
  'assets/protocol/run.mjs': 'tK1WMMuzuW4BU87Abs6Zz4ePOzNlLDv2Lc7dd2AmerQ=',
  'assets/protocol/search.mjs': '32dkNMAwHPnLn7a4K3QQAUXOMhEHtFZ+5KVWrpGTNhA=',
  'assets/protocol/terms.mjs': 'vr4e0Gr+enZWnoEwLz8M2UL5AG2niNgRWY+bOYm2fKA=',
  'content/en/guida-permessi.md': 'tHybhHgAs3BSvprfviQjabaVPrHfIDvAzvgzBvxUywQ=',
  'content/en/guida.md': 'dE73WcmHKSvBHtnm420i63IyiA/4qYkiYRlY/Th0JrQ=',
  'content/en/lessons/0/01-che-cosa-significa-sicuro.md': '4GZcL/xhDnZMOILVTNySLiLfwFexkCKGTZMvp8BVLN8=',
  'content/en/lessons/0/indice.json': 'GgJT3tKf2lBiUiXXaZ9HaGFcXe0gdIcxKXgUTircI8s=',
  'content/en/lessons/1/01-needham-schroeder.md': 'pKLmHELPPK4JSp3hXOkIPh1VTyDMqz+XkSxT/Ktpdzk=',
  'content/en/lessons/1/02-domanda-e-risposta.md': '3YDhcGxLPVa71UO8/3F7OLfd1sY4zsfaA+DXskW08Z4=',
  'content/en/lessons/1/03-server-fidati.md': 'jqJG4gys2QyvZO6aL54XD99XTOLjR5TTVa4dnNKZupY=',
  'content/en/lessons/1/indice.json': 'aFJ3pHxmKn3bJa6wJ54FMpczbezT0m2jNKS4Q8l/sYQ=',
  'content/en/lessons/modelli/01-matrice-degli-accessi.md': 'Vj5kv7W66jbhxjalDmDR/FybYNgmhhUMG40HeUYT7Is=',
  'content/en/lessons/modelli/02-bell-e-lapadula.md': 'oijqzB/aWeXXO2NplxHNnMrwA2If6gsh4wTPHzwhAP0=',
  'content/en/lessons/modelli/03-biba.md': '+SjW434CVyRw6S6roboRGO5nr6eaI8TTj0IRkuldbxI=',
  'content/en/lessons/modelli/04-clark-e-wilson.md': '5PDixy9gNNzmz2MZBzI6b2hjjJgnEeItriB6lyYmIQE=',
  'content/en/lessons/modelli/05-non-interferenza.md': 'l4HMagd/LRFQyTW2pwphhWpwl/WNXcRSEoL6IbOxV9A=',
  'content/en/lessons/modelli/indice.json': 'g24b+EdbgynvCpJ8hEZB21qMI6kcah/mBnFi3Qav9eQ=',
  'content/it/guida-permessi.md': 'hPhlmibBRAOt/wONxi729y0rj2DZEcGVhQvfB+q9O4Q=',
  'content/it/guida.md': 'N4VR5pp88IIbIwxerA9aGuf/TQcfuexrKX72T1tLnqs=',
  'content/it/lessons/0/01-che-cosa-significa-sicuro.md': 'Z4K9aranDFPyUqcC59EzYBfZNj72jhSKUsHnOJspFsw=',
  'content/it/lessons/0/indice.json': 'rsvObJhGU4FRKjFDkpOiKlH0whcS0kZ+UM/0gfjG/gQ=',
  'content/it/lessons/1/01-needham-schroeder.md': 'AaN4DLVwVeUkLlu9ba8CASUDElFvNNU1iRjSIrvM3fs=',
  'content/it/lessons/1/02-domanda-e-risposta.md': 'q0/P888IrR5G6Qw3x3lGaCfut7flDbuVL4Qk2mdV5DY=',
  'content/it/lessons/1/03-server-fidati.md': '2oBkezT/XYXFvmCpdrrRJ5UZl7dan2amLmT1fOTI9IQ=',
  'content/it/lessons/1/indice.json': 'qW9ntIJFOojO6i4/F/zy6oGBBkqT1CV1jlM9t08Nq2w=',
  'content/it/lessons/modelli/01-matrice-degli-accessi.md': '0hcptHUpn0Poxvb83VXaPyCkrfpg+40IzthOWy/b0dk=',
  'content/it/lessons/modelli/02-bell-e-lapadula.md': '86mJ0pbsuRs2hF8hL3fb4eGRdZFIRAJyQOzliIBigQU=',
  'content/it/lessons/modelli/03-biba.md': 'eZ1oNxqPEPRys7ILLfnt35KZpUHggwwkR91HB0duCHg=',
  'content/it/lessons/modelli/04-clark-e-wilson.md': '0A39z4QDAcvRFpnUwvBYco8rdtTIepeCZx7a3kfDKGo=',
  'content/it/lessons/modelli/05-non-interferenza.md': 'Uw1DTHutSR+F1OstG4Kb4t+zuR/DWtvN4riUOubWNBU=',
  'content/it/lessons/modelli/indice.json': 'GKaHyZcsX8HJ69Q0x9fm9f8xMkSqBxVR1ArPoA6h7Lg=',
  'crediti.html': 'xljIxuJpatZYwPCwaY1M+FF4rzxZXeu4oiwjVOAnciU=',
  'en/credits.html': '3aPCE4RWrXOLJmnyVuIFCprTv28peAUXcTEN/jso3Eg=',
  'en/index.html': 'hi/8XgoiZ9YOfE5SpmPvSav/7CrTf3g/4J1mYpyfwhk=',
  'en/lab.html': 'pYXJEvWfnxyL/oMKNaSuVfXJiMaBRae4333yiyJWWIA=',
  'en/manifest.webmanifest': 'dsnS3bmjOietCg7Rvk7WeLaZap832kxXmIVkMeViU9Q=',
  'index.html': 'wg+jZ47PG8dK1/sTfMtrTGws89I5GhGLfsE91gxZy5s=',
  'lab.html': 'ObXt9zNHLZA7YPIQUPSJYPl9It+RmudG1kd10sNnR6I=',
  'manifest.webmanifest': 'Evr2Kpz+jRoBqT+PYTgdabuMwlwUiQbhgWJq9PQTo78=',
};
