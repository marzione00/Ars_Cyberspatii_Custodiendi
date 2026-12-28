// The site without a network. The whole site is small: this worker keeps a copy of every file when it is installed, and
// from then on answers with the copies, so that a page and its modules always belong to the same release.
//
// A new release arrives with a new number: the browser downloads it beside the old one, which goes on serving the open
// pages, and uses it when they have all been closed.
const VERSION = '0.2.0';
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
  'assets/common/background.js': 'v0JNpIdCiJZ/2gmHBAYwBWq1dwz3wMVfO0fZFe9F6hg=',
  'assets/common/dom.mjs': 'QDVc/Q2r0GatORTFAjNf911amStiLNzhO1BEjl2b9Ds=',
  'assets/common/fonts.css': 'KXa/oRDdfMDQxs9zbfwANS9o4ZanEdovZaTrA6Ymb3Y=',
  'assets/common/guard.js': 'tVWfoXbOSURsnwxpm+jHJBrKodiOsyfMBf+CckAT2FI=',
  'assets/common/i18n.mjs': 'tPXgcj8evIgQcjM0IZzOckWo7h9G7vo1SR92VPiZsjY=',
  'assets/common/markdown.mjs': 'I+TWLY75n0GG/asEsXMNFefpHDfIDGwFgG/DY4LRkNU=',
  'assets/common/math.mjs': 'T6D+QwGRwxZrhyQIJyfp7pP8u1b9Qncw7SwTQ4+91GA=',
  'assets/common/numbers.mjs': '4h+Mce5Zn5NvSMjN5OND0l234YnHW3iVIUoiN8cqhj4=',
  'assets/common/offline.mjs': 'RfijYYA/37Ygju1fI1a23AldnG3mceI7LB+V/+1alJ8=',
  'assets/common/portal.mjs': 'IauB0DP8ViWzvf18y2DxCv7F4OrI9MQf/Bm+ntcNt18=',
  'assets/common/signature.css': 'uzXp3vlD1K7xhIdoVG53FwPTgDZ+7+zzlaVkLKBLkbA=',
  'assets/common/texts-en.mjs': 'SSQKIQ/67DhtOlWl4qJNxWRBJkLQtVx66FJ2qsySq40=',
  'assets/common/theme-button.mjs': 'h/0+v+xLKrMiSu+puNlCN5MP8o4pWf4qrUieYpc4tB0=',
  'assets/common/theme-page.mjs': 'tDp/vFcWiFwBxtNg0E9ZQLo10rl2mYcZFk6RDPN1DAg=',
  'assets/common/theme.css': 'Co0/S1pgi0JXjBf61C37rLG49iWqiKWQPR3KbbKfC4U=',
  'assets/common/theme.js': 'M9Pt259ab4amaIw/JtttGQp9ki4p/J2SklOvoUf9cik=',
  'assets/figures/engine/player.mjs': 'vPfkpKQS9tzlJKHANgiWbAQdOTLULxA/3hhSCM38SKY=',
  'assets/figures/engine/scene.mjs': 'Xc7n8vk163tIvvOpjLmF3VCOJBH1NNQ46WhArRVvrg0=',
  'assets/figures/engine/space.mjs': '4GdEP1w/ui22/Cg/tAGtCyzdWsmkMsw6JXXUZozakyA=',
  'assets/figures/figures.css': 'P1DPVRQXUTK0DnaR6bgwY5I18gEhkNIctzPbiymABTQ=',
  'assets/figures/index.mjs': 'rtGkqi1OToiWTC3Ufj6K7JSepJATYqY6WrNCRJMqM0E=',
  'assets/figures/protocols/middle.mjs': '1L4+sGxNx1CBeHz/m431g3JBBSHneTvhpeYZSDXsIqE=',
  'assets/figures/protocols/relay.mjs': 'ziFVi/wHLEpl0tGajoeeuhzhomHOYA8c1wL8lFbzSgQ=',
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
  'assets/home/home.css': 'h8XlAKvuxkV9+a0v+8KacgcMR8Wg6zwsYKQOY7s7u+o=',
  'assets/home/home.mjs': 'O1u4bRcs6Gg9hds+Q9voE9kELUAmgeU2lEvHzOWxYYA=',
  'assets/images/icon-192.png': 'wUVoSrwUBgpmFey+tXLcxqzeJM6c6X9ojO69alAWwVQ=',
  'assets/images/icon-512.png': 'QHGsxL2SMBa/U8OQQ3+J/uSTsrxHIzB080hwkNrdqVI=',
  'assets/images/mark.svg': '++4HINbdJnFY6Yzakfr1P8leX/HdPtvtohyi90VRvtQ=',
  'assets/images/symbols.svg': 'VSHfLrplKR1ERxOHLyzDhmZIaqJitXuohx2neRHK5qQ=',
  'assets/lab/lessons/check.mjs': 'Pz4z+G2r8sS/u3VQAaZk384uXsk4wzfaGKDVkp/SzqM=',
  'assets/lab/lessons/colours.mjs': 'umiuwCCcYX9vbJqjnYkGDcOmmNpYQv4Qisepbq1SVQE=',
  'assets/lab/lessons/lessons.css': 'VrGIK5MFYeApCL1qtwGtRgGRzWH0QvkdeZOVNON/kvQ=',
  'assets/lab/lessons/notes.mjs': '9X8p7FTDtuPXTYGQ+SIIol1+zjRuNnh4eYlJ/J9l+aA=',
  'assets/lab/lessons/read.mjs': 'l9MLbScKBjFe2HngHgNEtWZz61mvc4RNIcEqtzQ+Rys=',
  'assets/lab/lessons/study.mjs': 'yCwytajD7DxZeCUlQ4okfNT5akAoYzfk2rfGx5z0IHE=',
  'assets/lab/modules.mjs': 'rRm1Z8QAKQgpCQA3yVkhmiGkLKy1vxmkubbLeF+dsdA=',
  'assets/lab/page/editor.mjs': 'Vne+aSZdUYm6fdThedyaow4FRol6UBaL8ES6o23QQms=',
  'assets/lab/page/guide.mjs': 'u5baxTx6Y73iIH7sF9dwjPLQ8ppj8eMASTFuIMv64aE=',
  'assets/lab/page/lab.css': 'GCmSOqqIbsbq4y/y2PKCnzWqXFwo2E/hLl9OyVlKOoY=',
  'assets/lab/page/layout.mjs': 'uMF5xSNrIfObnn9Tf+f3Ao5gT7Rv3TF8nbr7s5pbtN0=',
  'assets/lab/page/main.mjs': 'Ro2M6PgJYrkT3D96AmPG4v99BaglG9qdw0zGeavOarI=',
  'assets/lab/page/run.mjs': 'sTuIPevD3XW53CFP4lBJ5yD148C6jy5/tI/ctOqpq4c=',
  'assets/lab/page/sharing.mjs': 'qr47OaflbHeGInCfbauT92I/YOsF60zNXiMJZvQUlO0=',
  'assets/lab/page/state.mjs': 'b6UxLcuZEaUZQpVKZsibbltuyH3YA1uQmCuVjqqdz5Y=',
  'assets/lab/page/steps.mjs': 'WhfL1i8X8w4QIdi1L0GGERRg6t4RecZkdrS7G3L576A=',
  'assets/lab/page/story.mjs': 'P4sYU+M1eRgjuAu4o36zzJT3EoIgLQcP8K+1bc9aETw=',
  'assets/lab/views/beliefs.mjs': 'CkmalK0gFlhg56/osKu9hFlew1IKAA85N+0wgvrdn/A=',
  'assets/lab/views/deduction.mjs': 'eMG9XTmxVfbQJZ/2wjp8yHu88o+9t0e29m61Do3/sgM=',
  'assets/lab/views/knowledge.mjs': 'GqU+3M9voVHmriIMnJEUe2jFJupxaXYT330DWUcJNok=',
  'assets/lab/views/properties.mjs': 'vh9HTgabtYtjLg+rEcOOkNQXemvbyzjxuPUEW4NT/Qo=',
  'assets/lab/views/views.css': 'mMZElURYzyGlJ7nxz9EgzZwUQ3bjKiq2w/ObV2W79xI=',
  'assets/protocol/compile.mjs': '2FCO/VRAEqtMceQuXWOINkZsFyvBaWkANiBMhzka85E=',
  'assets/protocol/drawing.mjs': 'fWZXxsdWNEIxZ98JIw1uQY/NTu8jyRhEirF3hGiCNiE=',
  'assets/protocol/knowledge.mjs': 'zQDHx4yMSuCcynY93yyMtuJsYx+KWAfo/JB52X/PBOk=',
  'assets/protocol/lexer.mjs': 'boEYNeq4TQClPyU+5R0fGuqOC87b+JxZIeGyuSXV1jE=',
  'assets/protocol/roles.mjs': '62nxqds1WijGTaurB4YZ95xXwWO8tZmuFclbSlfm9+0=',
  'assets/protocol/run.mjs': 'tK1WMMuzuW4BU87Abs6Zz4ePOzNlLDv2Lc7dd2AmerQ=',
  'assets/protocol/search.mjs': 'WQlVSjWJkSXhT6KUUWQWEbXYaAJg32PcMJywK88lXSA=',
  'assets/protocol/terms.mjs': 'uUKw2vHoz6T8RXEyv9cvZdDbf1NLHExWV4DsK0lygfA=',
  'content/en/guida.md': 'dE73WcmHKSvBHtnm420i63IyiA/4qYkiYRlY/Th0JrQ=',
  'content/en/lessons/0/01-che-cosa-significa-sicuro.md': '4GZcL/xhDnZMOILVTNySLiLfwFexkCKGTZMvp8BVLN8=',
  'content/en/lessons/0/indice.json': 'GgJT3tKf2lBiUiXXaZ9HaGFcXe0gdIcxKXgUTircI8s=',
  'content/en/lessons/1/01-needham-schroeder.md': 'pKLmHELPPK4JSp3hXOkIPh1VTyDMqz+XkSxT/Ktpdzk=',
  'content/en/lessons/1/02-domanda-e-risposta.md': '3YDhcGxLPVa71UO8/3F7OLfd1sY4zsfaA+DXskW08Z4=',
  'content/en/lessons/1/indice.json': 'w/jdvr5Pum+m1UtWd5ctz1+t/Bikf2vXSIc3KCS8rHM=',
  'content/it/guida.md': 'N4VR5pp88IIbIwxerA9aGuf/TQcfuexrKX72T1tLnqs=',
  'content/it/lessons/0/01-che-cosa-significa-sicuro.md': 'Z4K9aranDFPyUqcC59EzYBfZNj72jhSKUsHnOJspFsw=',
  'content/it/lessons/0/indice.json': 'rsvObJhGU4FRKjFDkpOiKlH0whcS0kZ+UM/0gfjG/gQ=',
  'content/it/lessons/1/01-needham-schroeder.md': 'AaN4DLVwVeUkLlu9ba8CASUDElFvNNU1iRjSIrvM3fs=',
  'content/it/lessons/1/02-domanda-e-risposta.md': 'q0/P888IrR5G6Qw3x3lGaCfut7flDbuVL4Qk2mdV5DY=',
  'content/it/lessons/1/indice.json': 'Os44iCKJWSJo/SnV1+GtWKiJbJng8oodZ1CXwIkebks=',
  'crediti.html': '0ShHBt13olF/EhRp6RRcueZLFrupUcYVhEn9Z0qhF84=',
  'en/credits.html': 'vHtOd31ZR800IMRwTMeXrrtC55guTeeQhCPRv2BcxvU=',
  'en/index.html': 'QGKCIx+BG/g9v4XRPaSZheoXhe2dVXVt8YWeW+boBEY=',
  'en/lab.html': 'IVX3QhHm8rBguoBEOWukXRE37vAzJxRDbT1WXThqZ30=',
  'en/manifest.webmanifest': 'dsnS3bmjOietCg7Rvk7WeLaZap832kxXmIVkMeViU9Q=',
  'index.html': 'F9QxUZJrakumktu7xi4UYdf4qNF4k8dWtRCLyQGg00I=',
  'lab.html': '69s2f4FZNwcyJMBo9QZ6z8NtfQy4FSSSyM4zKlVoWss=',
  'manifest.webmanifest': 'Evr2Kpz+jRoBqT+PYTgdabuMwlwUiQbhgWJq9PQTo78=',
};
