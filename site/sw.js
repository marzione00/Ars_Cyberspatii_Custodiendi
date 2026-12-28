// The site without a network. The whole site is small: this worker keeps a copy of every file when it is installed, and
// from then on answers with the copies, so that a page and its modules always belong to the same release.
//
// A new release arrives with a new number: the browser downloads it beside the old one, which goes on serving the open
// pages, and uses it when they have all been closed.
const VERSION = '0.6.0';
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
  'assets/common/signature.css': 'uzXp3vlD1K7xhIdoVG53FwPTgDZ+7+zzlaVkLKBLkbA=',
  'assets/common/texts-en.mjs': '8OZ52lxicrL6XXCFeiQ7gxEQDPpHdqV0DrEhPtLkT8k=',
  'assets/common/theme-button.mjs': 'h/0+v+xLKrMiSu+puNlCN5MP8o4pWf4qrUieYpc4tB0=',
  'assets/common/theme-page.mjs': 'tDp/vFcWiFwBxtNg0E9ZQLo10rl2mYcZFk6RDPN1DAg=',
  'assets/common/theme.css': 'GkFT8UNjt5iUzFwTszEzhCNKI5undwx9v3LUhJ5OWnQ=',
  'assets/common/theme.js': 'M9Pt259ab4amaIw/JtttGQp9ki4p/J2SklOvoUf9cik=',
  'assets/figures/engine/player.mjs': 'm5pLtcO2jElCOkTlHgzP5/uYGNc0DtBOVLbtM4Wxod0=',
  'assets/figures/engine/scene.mjs': 'at7gqSTq7EnAq5F5dpYNrdhfxlTi7nfKtTWfjiU7Xeg=',
  'assets/figures/engine/space.mjs': '4GdEP1w/ui22/Cg/tAGtCyzdWsmkMsw6JXXUZozakyA=',
  'assets/figures/figures.css': 'P1DPVRQXUTK0DnaR6bgwY5I18gEhkNIctzPbiymABTQ=',
  'assets/figures/index.mjs': 'DeETcSq6xpbjJ192mmXO+dRYtwnGiGGTF8+ySFNAT0M=',
  'assets/figures/models/lattice.mjs': 'PJ1kH9giDlESWkBEdP6qAh8v560lBuOsLs9brELGS4I=',
  'assets/figures/models/policies.mjs': 'maNGUkpMpyS4pS4wOcG8VdIC07ivBvcQIakAE2+CgHU=',
  'assets/figures/models/systemz.mjs': 'hGcmq2Hd64Dr9Z1fGKMe7L+OqZ1Ng5+KrmoqVj3JCsw=',
  'assets/figures/models/turing.mjs': 'laHN1W+zPCzuwg99BjbY7USDnFwpcHY4EHeHDsYViYI=',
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
  'assets/home/home.mjs': 'O1u4bRcs6Gg9hds+Q9voE9kELUAmgeU2lEvHzOWxYYA=',
  'assets/images/icon-192.png': 'wUVoSrwUBgpmFey+tXLcxqzeJM6c6X9ojO69alAWwVQ=',
  'assets/images/icon-512.png': 'QHGsxL2SMBa/U8OQQ3+J/uSTsrxHIzB080hwkNrdqVI=',
  'assets/images/mark.svg': '++4HINbdJnFY6Yzakfr1P8leX/HdPtvtohyi90VRvtQ=',
  'assets/images/symbols.svg': '+Be8ETSskBb4m+GV3Oyt30ib87dqyPWnuooeRcgwfxA=',
  'assets/lab/lessons/check.mjs': 'gGS1Ht437vdrFA9OVM4rWolgZPkF93cAowJiG4uv+lI=',
  'assets/lab/lessons/colours.mjs': 'umiuwCCcYX9vbJqjnYkGDcOmmNpYQv4Qisepbq1SVQE=',
  'assets/lab/lessons/lessons.css': '9N0ln3LPkFjuWNEu3crA8SsdO23ut+5ErKcSnmL6CIQ=',
  'assets/lab/lessons/notes.mjs': 'g98gvqHtBiahgZzfagTKeGlWjO1CzjiOSu0zkWzIYmc=',
  'assets/lab/lessons/read.mjs': 'l9MLbScKBjFe2HngHgNEtWZz61mvc4RNIcEqtzQ+Rys=',
  'assets/lab/lessons/study.mjs': 'JUtsVvdXSnY+Z+p6pO2IJ9TDBJnwR8r0a5RUlSY7KGA=',
  'assets/lab/modules.mjs': 'l7ucYo8GpLNEVbqigvsjSrVq7e8FFeDx9HUUGl7AB0k=',
  'assets/lab/page/editor.mjs': 'Vne+aSZdUYm6fdThedyaow4FRol6UBaL8ES6o23QQms=',
  'assets/lab/page/guide.mjs': 'E1iVCn7SP6qr7UaA+LxKYBcmZIf3ea/9En4eSInW7ZE=',
  'assets/lab/page/lab.css': 'dtdNkNfx+pY80U2Dtlt8gJpgYHL+rrAxyFYRiCQymJU=',
  'assets/lab/page/layout.mjs': 'uMF5xSNrIfObnn9Tf+f3Ao5gT7Rv3TF8nbr7s5pbtN0=',
  'assets/lab/page/main.mjs': 'Ro2M6PgJYrkT3D96AmPG4v99BaglG9qdw0zGeavOarI=',
  'assets/lab/page/run.mjs': 'sTuIPevD3XW53CFP4lBJ5yD148C6jy5/tI/ctOqpq4c=',
  'assets/lab/page/sharing.mjs': 'qr47OaflbHeGInCfbauT92I/YOsF60zNXiMJZvQUlO0=',
  'assets/lab/page/state.mjs': 'b6UxLcuZEaUZQpVKZsibbltuyH3YA1uQmCuVjqqdz5Y=',
  'assets/lab/page/steps.mjs': 'WhfL1i8X8w4QIdi1L0GGERRg6t4RecZkdrS7G3L576A=',
  'assets/lab/page/story.mjs': 'laTh+1MENaB1y5MazvmsGUl0XeU+XRLM+AmV2Bo+Y8k=',
  'assets/lab/views/beliefs.mjs': 'CkmalK0gFlhg56/osKu9hFlew1IKAA85N+0wgvrdn/A=',
  'assets/lab/views/deduction.mjs': 'eXuwNTXoVF3sJddkalIcMLp7AZUnED/gFgiZHeM9Y8Y=',
  'assets/lab/views/knowledge.mjs': 'GqU+3M9voVHmriIMnJEUe2jFJupxaXYT330DWUcJNok=',
  'assets/lab/views/properties.mjs': 'vh9HTgabtYtjLg+rEcOOkNQXemvbyzjxuPUEW4NT/Qo=',
  'assets/lab/views/views.css': 'mMZElURYzyGlJ7nxz9EgzZwUQ3bjKiq2w/ObV2W79xI=',
  'assets/models/access.mjs': 'VqFeNxuUjEr0kqGDwOopztsQEMNnR63OOSK5rl6qjXY=',
  'assets/models/integrity.mjs': 'k02bYfcczz+1slOjI7gAKiALkDzP10R68lmcPJAHCdA=',
  'assets/models/levels.mjs': '2kcIL3u+jTEjb258RfRdX+6I43002H1Fd5Nf2qgtlUA=',
  'assets/models/turing.mjs': 'Q0fHFhh1g9mAYjEyRZtcfgvhba5nDAxlEbY/xy+CTeU=',
  'assets/protocol/compile.mjs': 'FfCh22tew3TwPRwIKr5dFk+DvCqvjojGeMl2FnVw7D0=',
  'assets/protocol/drawing.mjs': 'pO+H8G4PUu7ZWNgknwjfI0IhQG/w2skylz5L6Bchuik=',
  'assets/protocol/knowledge.mjs': 'zQDHx4yMSuCcynY93yyMtuJsYx+KWAfo/JB52X/PBOk=',
  'assets/protocol/lexer.mjs': 'Xs4TWCqKwRwPAZGyXVvMsNnvnsSqRyJJ8KCCje3vib0=',
  'assets/protocol/roles.mjs': 'c5VQD8eUAUVcOYzxnPdo9WPhDEAWE6OnTFiVs8EMHAE=',
  'assets/protocol/run.mjs': 'tK1WMMuzuW4BU87Abs6Zz4ePOzNlLDv2Lc7dd2AmerQ=',
  'assets/protocol/search.mjs': '32dkNMAwHPnLn7a4K3QQAUXOMhEHtFZ+5KVWrpGTNhA=',
  'assets/protocol/terms.mjs': 'vr4e0Gr+enZWnoEwLz8M2UL5AG2niNgRWY+bOYm2fKA=',
  'content/en/guida.md': 'dE73WcmHKSvBHtnm420i63IyiA/4qYkiYRlY/Th0JrQ=',
  'content/en/lessons/0/01-che-cosa-significa-sicuro.md': '4GZcL/xhDnZMOILVTNySLiLfwFexkCKGTZMvp8BVLN8=',
  'content/en/lessons/0/indice.json': 'GgJT3tKf2lBiUiXXaZ9HaGFcXe0gdIcxKXgUTircI8s=',
  'content/en/lessons/1/01-needham-schroeder.md': 'pKLmHELPPK4JSp3hXOkIPh1VTyDMqz+XkSxT/Ktpdzk=',
  'content/en/lessons/1/02-domanda-e-risposta.md': '3YDhcGxLPVa71UO8/3F7OLfd1sY4zsfaA+DXskW08Z4=',
  'content/en/lessons/1/03-server-fidati.md': 'jqJG4gys2QyvZO6aL54XD99XTOLjR5TTVa4dnNKZupY=',
  'content/en/lessons/1/indice.json': 'aFJ3pHxmKn3bJa6wJ54FMpczbezT0m2jNKS4Q8l/sYQ=',
  'content/en/lessons/modelli/01-matrice-degli-accessi.md': 'ugfSu86bbc8V4nWKa+WwxL0qO3HHh8mvuMVu80q3eiY=',
  'content/en/lessons/modelli/02-bell-e-lapadula.md': 'oijqzB/aWeXXO2NplxHNnMrwA2If6gsh4wTPHzwhAP0=',
  'content/en/lessons/modelli/03-biba.md': '+SjW434CVyRw6S6roboRGO5nr6eaI8TTj0IRkuldbxI=',
  'content/en/lessons/modelli/indice.json': 'zym0by6wrCpFQA4oMUoMeRnHNX2lx/SiXsc9y3vzoOI=',
  'content/it/guida.md': 'N4VR5pp88IIbIwxerA9aGuf/TQcfuexrKX72T1tLnqs=',
  'content/it/lessons/0/01-che-cosa-significa-sicuro.md': 'Z4K9aranDFPyUqcC59EzYBfZNj72jhSKUsHnOJspFsw=',
  'content/it/lessons/0/indice.json': 'rsvObJhGU4FRKjFDkpOiKlH0whcS0kZ+UM/0gfjG/gQ=',
  'content/it/lessons/1/01-needham-schroeder.md': 'AaN4DLVwVeUkLlu9ba8CASUDElFvNNU1iRjSIrvM3fs=',
  'content/it/lessons/1/02-domanda-e-risposta.md': 'q0/P888IrR5G6Qw3x3lGaCfut7flDbuVL4Qk2mdV5DY=',
  'content/it/lessons/1/03-server-fidati.md': '2oBkezT/XYXFvmCpdrrRJ5UZl7dan2amLmT1fOTI9IQ=',
  'content/it/lessons/1/indice.json': 'qW9ntIJFOojO6i4/F/zy6oGBBkqT1CV1jlM9t08Nq2w=',
  'content/it/lessons/modelli/01-matrice-degli-accessi.md': 'Fc0ki5VgRybmDBHTH+9rpRjt+UeeWbt69abU6NzNDSI=',
  'content/it/lessons/modelli/02-bell-e-lapadula.md': '86mJ0pbsuRs2hF8hL3fb4eGRdZFIRAJyQOzliIBigQU=',
  'content/it/lessons/modelli/03-biba.md': 'eZ1oNxqPEPRys7ILLfnt35KZpUHggwwkR91HB0duCHg=',
  'content/it/lessons/modelli/indice.json': 'wQF9+ICeWg3gNvmk/UA0MttP3BWEeWW0cyuewHdyjGs=',
  'crediti.html': 'zWLY6TTBUFTCmVuBlkaTnwTsrLFfWwgrL5834HGDxQk=',
  'en/credits.html': 'TG3dt7I4QEfk8ebX21nZTtPjFwQALaXr5ec+pbEkm1I=',
  'en/index.html': '2kxTmuKYIqwztPd5r0f3dXN/JNdOVu1YHOrfmu/93Yo=',
  'en/lab.html': 'GTNSpcyIjadlEJcVEISwd+JDVatFE1QBDr9orvfTzik=',
  'en/manifest.webmanifest': 'dsnS3bmjOietCg7Rvk7WeLaZap832kxXmIVkMeViU9Q=',
  'index.html': 'NUMrza6tgRfvH4ICRRMqNnyNXmKf8dr2bBRnFZ8IRBU=',
  'lab.html': 'wqRFyjtPPfJd5UODcoDtoOjb7CX+EknUtL4UA13CamI=',
  'manifest.webmanifest': 'Evr2Kpz+jRoBqT+PYTgdabuMwlwUiQbhgWJq9PQTo78=',
};
