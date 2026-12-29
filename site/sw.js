// The site without a network. The whole site is small: this worker keeps a copy of every file when it is installed, and
// from then on answers with the copies, so that a page and its modules always belong to the same release.
//
// A new release arrives with a new number: the browser downloads it beside the old one, which goes on serving the open
// pages, and uses it when they have all been closed.
const VERSION = '0.41.0';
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
  'assets/common/numbers.mjs': 'b/TXyb9Llf2MMV0LcO6kSzEOfjMBPxlh1HFmjlfLTUM=',
  'assets/common/offline.mjs': 'RfijYYA/37Ygju1fI1a23AldnG3mceI7LB+V/+1alJ8=',
  'assets/common/portal.mjs': 'IauB0DP8ViWzvf18y2DxCv7F4OrI9MQf/Bm+ntcNt18=',
  'assets/common/program.mjs': 'zSvFmdmvmZIhi6hvqNEBaLjzeNEeOTqL5fShANue8Jg=',
  'assets/common/signature.css': 'uzXp3vlD1K7xhIdoVG53FwPTgDZ+7+zzlaVkLKBLkbA=',
  'assets/common/texts-en.mjs': 'FGIJok+UdbVRJPNyuJ+F2kt/VjkpsrCj8xfFCjIw85w=',
  'assets/common/theme-button.mjs': 'h/0+v+xLKrMiSu+puNlCN5MP8o4pWf4qrUieYpc4tB0=',
  'assets/common/theme-page.mjs': 'tDp/vFcWiFwBxtNg0E9ZQLo10rl2mYcZFk6RDPN1DAg=',
  'assets/common/theme.css': 'GkFT8UNjt5iUzFwTszEzhCNKI5undwx9v3LUhJ5OWnQ=',
  'assets/common/theme.js': 'M9Pt259ab4amaIw/JtttGQp9ki4p/J2SklOvoUf9cik=',
  'assets/common/timeline.mjs': 'NpXZ3Nuf6LHYNidW5lNnu5g7McZ/o0+tb3RSJA3ocYo=',
  'assets/crypto/games.mjs': 'xrpvhbU6XA/5TZn9scnU6x6TFaapk+cHiKJFf7ZqIP4=',
  'assets/crypto/network.mjs': 'BCgYY8oyqLiTUzz/HK+bIckkU6yOR541uE2iy8B3G/4=',
  'assets/crypto/random.mjs': 'asFiPWzCHlbPhGzO2MBoaTvXhfwXPGLZ2MPNZdCKJEo=',
  'assets/crypto/sha256.mjs': '7HCnbq5Yt5kaas4klv5tomMPRbx0Ywkcs5ZLylA07WE=',
  'assets/crypto/side.mjs': 'AP3y8ozJXvGgvFJ4MQXLmFhqbp+Cl52ZG5Gmg7CHeDQ=',
  'assets/crypto/toy.mjs': 'ZQwRp+KVd8U8LUntl2x8dlLgCbKFlOfr88wZ2t+HRRQ=',
  'assets/experiments/channels/cache.mjs': 'C8KeIzOWyU2iOE+8EtF3kYt7XsOZrgwiOchLqRNqKNY=',
  'assets/experiments/channels/comparison.mjs': 'xa0sFFwZeXVgfwyfZiEumo7RaGkGdB9UzWuLGgUKABA=',
  'assets/experiments/channels/covert.mjs': '3N5fr0ly43HV8KK6EwAniSJ2sP3Cjs/VMwMTyS3ffYk=',
  'assets/experiments/channels/speculation.mjs': 'W/nzOv/zjs/mS/fim5JarprNB4SJSEg45OuLdxeM3as=',
  'assets/experiments/channels/welch.mjs': 'MQlPsoWV1v7mUP8VfHnDbV2O6uFBGuCs6JiPh7zbPUo=',
  'assets/experiments/crypto/birthday.mjs': 'CbhO2Dwncqb8V5hxwkRQnLdK7oHZ1TkUiRDbiBX/0cM=',
  'assets/experiments/crypto/key.mjs': 'tkyLpk1g9xj8pg8KQs3gUOC0zLAN3ti779Y1rI4uLeE=',
  'assets/experiments/crypto/lamport.mjs': 'tiuZPOHySGliXsp3i+UwVD7M+KZk8puFgSKyP7ejjKE=',
  'assets/experiments/crypto/length.mjs': 'DG/OxEwF3GQKz+ju6qiqcBCVxgEQchhLiQjXzm+FhFA=',
  'assets/experiments/crypto/logarithm.mjs': 'IPllk5U1SJwipJSQG+loShUUBFxfW63ZPdYg4BL8U1s=',
  'assets/experiments/crypto/switching.mjs': 'MAYSyVcKvFJVViLvVrtzgRnc+4p4zwKieknpYC+m+I0=',
  'assets/experiments/crypto/tag.mjs': 'oxqc4TAZUtXSI8qFCqPZHbAkrDbyEzdlji7Tyxfenhw=',
  'assets/experiments/engine/bench.mjs': 'EY7nU93pLdFfavx0Z2WBH31UWmrlewf1kME/XdmNI4k=',
  'assets/experiments/engine/chart.mjs': 'af+LppduRSeAlRsuGmwgMK/bDx6aRXUkmmIRv+tqmJ8=',
  'assets/experiments/index.mjs': 'lBZhF13v4hvRR27tRC6W5+D6gkbM5fflvkwJt+BgQ5E=',
  'assets/experiments/network/flood.mjs': '8er8PNhx9sUy1oY9X38Livj1aTQt/UtqsNZNgxibWLU=',
  'assets/experiments/network/poisoning.mjs': 'vLB5rbMAnC9mn1l06cN6V+P84h0laVrKtn461MFVrTo=',
  'assets/experiments/network/replay.mjs': '4RZvVyZNGxNCmx1Q1j7H+pht/B0+kjUCweUjQUHdUNg=',
  'assets/experiments/network/validation.mjs': 'aAokQ07QTvAvydp74nDHPA1Dz3/dvOk8N5q0iUItz30=',
  'assets/figures/engine/player.mjs': 'm5pLtcO2jElCOkTlHgzP5/uYGNc0DtBOVLbtM4Wxod0=',
  'assets/figures/engine/scene.mjs': 'at7gqSTq7EnAq5F5dpYNrdhfxlTi7nfKtTWfjiU7Xeg=',
  'assets/figures/engine/space.mjs': '4GdEP1w/ui22/Cg/tAGtCyzdWsmkMsw6JXXUZozakyA=',
  'assets/figures/figures.css': '5mRFjfwENJ8LCVAirNx7DC0KAqCsotMb4qQKTTH9HRc=',
  'assets/figures/index.mjs': 'ax73R7Pf0RoLBxr6ESH37vogLIt5XBcc8KWpVkoJCwE=',
  'assets/figures/models/lattice.mjs': 'PJ1kH9giDlESWkBEdP6qAh8v560lBuOsLs9brELGS4I=',
  'assets/figures/models/policies.mjs': 'maNGUkpMpyS4pS4wOcG8VdIC07ivBvcQIakAE2+CgHU=',
  'assets/figures/models/systemz.mjs': 'hGcmq2Hd64Dr9Z1fGKMe7L+OqZ1Ng5+KrmoqVj3JCsw=',
  'assets/figures/models/turing.mjs': 'laHN1W+zPCzuwg99BjbY7USDnFwpcHY4EHeHDsYViYI=',
  'assets/figures/models/twins.mjs': 'FMEKpyuv4nLPZb5RHyORfoSGDcLOsEZatEb0bjp0tv0=',
  'assets/figures/protocols/exponents.mjs': '481aF7B8qrPWztLUerk5OHUYrs54Lt9Qdx/Epb9JgLU=',
  'assets/figures/protocols/handshake.mjs': '/KahKdmDULiEQe7xf/Dvb1dendB5TKUTzPsOP0cVYG0=',
  'assets/figures/protocols/middle.mjs': '1L4+sGxNx1CBeHz/m431g3JBBSHneTvhpeYZSDXsIqE=',
  'assets/figures/protocols/relay.mjs': 'ziFVi/wHLEpl0tGajoeeuhzhomHOYA8c1wL8lFbzSgQ=',
  'assets/figures/protocols/substitute.mjs': 'vG8WOyZIhHABG44oEsl8JExYCJzDJT1gNdKyslBvbuY=',
  'assets/figures/protocols/ticket.mjs': 'M3GmKOKvhvxcdeJyce8YBi9DzVF8Ja1YlrLge4brg/E=',
  'assets/flows/certify.mjs': 'TYqP3mD4mSQ2FcXviSWeOlUG7TZltEbaWvYBx95P6ok=',
  'assets/flows/compile.mjs': '3FMvDMD+dq+KgEt3Qu8AB1LGmvEGbA99Nwi0G94jmQI=',
  'assets/flows/drawing.mjs': '91/Av6Op7E44OaYCBpXJYHG6xEPDwPR1esxsoNuYPOU=',
  'assets/flows/run.mjs': 'Ar8f6zYwtkZjVZyjbEsdPjKdtetyEoycOi/zBC/tBe8=',
  'assets/flows/search.mjs': 'CKbAydv/J/W9nfZQyO4m75Mik1iaXv09a6SSF4lR7+Y=',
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
  'assets/images/symbols.svg': 'oK3pGcQFTKzr1YcMmK66UUdsEQKUGstGl/uuSRt4dgA=',
  'assets/lab/languages/flows.mjs': 'jhxk4Z5mhPRv02SSEqhaCAR3UWfzMYfjBK1Y3CT+ZXc=',
  'assets/lab/languages/index.mjs': '17TK87SoQefVYtvJIOcWYenW44FrYVaAtZ1dPMbr8qc=',
  'assets/lab/languages/permissions.mjs': '3YThtShxSgEIqYFjstm5Shy3+vbkuFV8YUhtR0KWUIY=',
  'assets/lab/languages/protocols.mjs': '6FvhRtw8Pd5GptgTy/afo7wKPOe0hOswhWpXIOjPJ1w=',
  'assets/lab/languages/story.mjs': 'laTh+1MENaB1y5MazvmsGUl0XeU+XRLM+AmV2Bo+Y8k=',
  'assets/lab/lessons/check.mjs': 'ugbEXFF3+vhs1xRFDcv/aEJMuI06FPxpkQqj1PG6b5s=',
  'assets/lab/lessons/colours.mjs': 'NUVTzrrQfYZLE5QF1Ad9Lm41AwNXuELPc/BqOx0xZlY=',
  'assets/lab/lessons/lessons.css': 'cTJJBBQOWX8XkQX8Ai2gcTvJnOqN2Y34f9WgMzoB218=',
  'assets/lab/lessons/notes.mjs': 'g98gvqHtBiahgZzfagTKeGlWjO1CzjiOSu0zkWzIYmc=',
  'assets/lab/lessons/read.mjs': 'rkv30NdW+SxSA7V8ccwlL4eo1ek10nNkJPZqRSbpVxE=',
  'assets/lab/lessons/study.mjs': 'jNr+D6lT2G0uA9KjYS5VGeqztb6BTINNzYgx9uiHNG8=',
  'assets/lab/modules.mjs': 'BVcBGm1qEYhskwUdb8sqE6Q4c6omT9QXG8zewN7vRhg=',
  'assets/lab/page/editor.mjs': 'Fr7IX6jXqzSIWzD8uuf8x9P7HXlOkTOu8K96skdH3nI=',
  'assets/lab/page/guide.mjs': 'WvKSn5CkgiD8Stp+C/8yGkJR8vCcCPlNWnGwJe5F1pY=',
  'assets/lab/page/lab.css': 's8JMLIaXCKr4UsFYRJMsrocoeJpxj4s/KR7i/C6AOYc=',
  'assets/lab/page/layout.mjs': 'kfalSXq9fGIzIddmtZHc2Iw/a+96xbwd0b5a6oFkZSA=',
  'assets/lab/page/main.mjs': 'psdDKE1Uvtr9d5sdSusDR7FJozTm7UUAE9/aVkdAExE=',
  'assets/lab/page/run.mjs': 'AdDrrh89TBoRAkaz8lYfw2m6Ubbk06aLeQIuieFFSV8=',
  'assets/lab/page/sharing.mjs': '7kPUGXPd08fjtg+fAONE8cwm3aV3vEsqI6gXgJrpSA4=',
  'assets/lab/page/state.mjs': 'CT7ASKz+rHXE8Uk1gdV2SFic3lZbAjf4XGM+o+P+uRo=',
  'assets/lab/page/steps.mjs': 'VEx35yqfgy3pljL8fZbr5vhpdiEFsA8bcP5xByft8fE=',
  'assets/lab/views/beliefs.mjs': 'CkmalK0gFlhg56/osKu9hFlew1IKAA85N+0wgvrdn/A=',
  'assets/lab/views/claims.mjs': 'Wl6JFVKz/2XZbZ8q4eOuAfv2HP6zTwXjvxklALh5Z2c=',
  'assets/lab/views/commands.mjs': 'HZlfAvFygEpwlXwg5pccE/Oi2pTd9kTujZ3mqBqUQMk=',
  'assets/lab/views/comparison.mjs': '+irJyiJ9Ed7P/VtPQR8z5/q+rU/HbIDYNcXm4zes0B4=',
  'assets/lab/views/deduction.mjs': 'EflmRJny0LIfPczoc4OMG8GvWnP9Gpc6nCYJ8UN35yo=',
  'assets/lab/views/knowledge.mjs': 'GqU+3M9voVHmriIMnJEUe2jFJupxaXYT330DWUcJNok=',
  'assets/lab/views/matrix.mjs': '98+Ox6oX5m6Ddz+pZnw6WL9O+xRy1KJXNl2rUulqU74=',
  'assets/lab/views/memory.mjs': 'le+4CK/oylVGsB7Y/J5vzFEfAVSXnJHgIbvOZGH+e7Q=',
  'assets/lab/views/properties.mjs': 'GFv7eHyaFensutTOKqQVgkMhUOLNPtCqL3mZUEEosXY=',
  'assets/lab/views/rules.mjs': 'ZDFkLcosp6BI7R0w43ZsR7UAFBwqKENnRntVhPbPl6w=',
  'assets/lab/views/views.css': '0+zqS/5UYzmqFX78XdFP+rW0Sp1tNgkUG/eyjOuXVJ4=',
  'assets/models/access.mjs': 'VqFeNxuUjEr0kqGDwOopztsQEMNnR63OOSK5rl6qjXY=',
  'assets/models/integrity.mjs': 'k02bYfcczz+1slOjI7gAKiALkDzP10R68lmcPJAHCdA=',
  'assets/models/interference.mjs': 'Ujnp6fd/R2GlGATCb3g9MYu6K9jSIJKgcA0IhBXhimk=',
  'assets/models/levels.mjs': '2kcIL3u+jTEjb258RfRdX+6I43002H1Fd5Nf2qgtlUA=',
  'assets/models/turing.mjs': 'Q0fHFhh1g9mAYjEyRZtcfgvhba5nDAxlEbY/xy+CTeU=',
  'assets/permissions/compile.mjs': '+Kq2qovnYtfB7yGiDTtPw3U6zKcSzqXBSUVnJXBjQ6o=',
  'assets/permissions/drawing.mjs': 'oQVowWYZEBJjdtMHuTI7rVmp+bFHf+SnNrTPjuEQE04=',
  'assets/permissions/run.mjs': 'UW/IaWwBYQzxnbTbcf3+BlP1WToxXIRqRYW09052uxw=',
  'assets/permissions/search.mjs': 'tdyRlSuHz0YCcBiTs5QZPcdWY0g9dw2q6sXt2lpXs34=',
  'assets/protocol/compile.mjs': 'RTquQk73pev4uLWK82GQTQX7teX9AnQ3qkYc1pOCxmM=',
  'assets/protocol/drawing.mjs': 'xuoWlHHTCdvAAskq5QxJ/xLYvk3mDv5fICC4GA0so98=',
  'assets/protocol/knowledge.mjs': 'gHcMZvZneawqILzXe8S3DwNpQ/9axHMa/ME00UNHvRg=',
  'assets/protocol/roles.mjs': 'FJQ17zPN+BKhJhPaeAkE8aVdNFbwgbr7kZdk30TKtLU=',
  'assets/protocol/run.mjs': 'vMBjNkcy3xVfXnDudSNQMXXp8nlxgbclwfsYnyIaNYc=',
  'assets/protocol/search.mjs': 'bCuKMso7fyTtfDGN1sIGZLdWT1n7w49uPTnp3DDb+Ds=',
  'assets/protocol/terms.mjs': 'taKRtcDbwppPrIyLxs/lkqOU+MllBwBBo/DCUiBo/Z4=',
  'assets/protocol/unread.mjs': 'VXRi7h6FNZju1vdGmLh3of58NiN2M8/THZFWgziwB70=',
  'content/en/guida-flussi.md': 'YwrrcGUNSE1FqTHAf0/VLjAsCFb7Kl9QbqonUpOz3rk=',
  'content/en/guida-permessi.md': 'tHybhHgAs3BSvprfviQjabaVPrHfIDvAzvgzBvxUywQ=',
  'content/en/guida.md': 'dE73WcmHKSvBHtnm420i63IyiA/4qYkiYRlY/Th0JrQ=',
  'content/en/lessons/0/01-che-cosa-significa-sicuro.md': '4GZcL/xhDnZMOILVTNySLiLfwFexkCKGTZMvp8BVLN8=',
  'content/en/lessons/0/02-saltzer-e-schroeder.md': 'ehYJeYESMIFRR1IkPsazL/S01pY2G2Nzt7aZ5Fbg2wQ=',
  'content/en/lessons/0/03-il-rischio.md': 'niL10bUt5lP17QPhy+IOxfguxSKY3Xz2xARz/OvLk0I=',
  'content/en/lessons/0/04-di-chi-ci-si-fida.md': 'HGENsLVsfU4lmXLyH+CLvGAPJbeTa2lrMf/NEMQ7lc0=',
  'content/en/lessons/0/indice.json': 'LUfZkmfg0/OuG8MPbI/9JwKv/x/iNqN2O+B7ZdlDpPI=',
  'content/en/lessons/1/01-needham-schroeder.md': 'pKLmHELPPK4JSp3hXOkIPh1VTyDMqz+XkSxT/Ktpdzk=',
  'content/en/lessons/1/02-domanda-e-risposta.md': 'xLunits286ovm48DZbj1B5vjUIQ8Tf1yrhtcT8ODPqk=',
  'content/en/lessons/1/03-server-fidati.md': 'jqJG4gys2QyvZO6aL54XD99XTOLjR5TTVa4dnNKZupY=',
  'content/en/lessons/1/04-woo-e-lam.md': 'bvZtSeaeVx0OAbPhbkdULwvD/YftDPg2mwNijcA7TyY=',
  'content/en/lessons/1/05-diffie-e-hellman.md': '71CgrvuIHCPY22k1uyu7FoOEqGbyoc644gT/Hm0kIXg=',
  'content/en/lessons/1/06-tls.md': 'mjUP4dbbzHpTykERw+v+Ka29R+AZU4emt/Mpe6Xs8bo=',
  'content/en/lessons/1/indice.json': '6odoyBOFeyEeIyc0MqOZAPUVVrg77zbphx2Fqx3uQPs=',
  'content/en/lessons/2/01-autenticazione.md': 'fyZQf9UcZBXvt3fm2GzFOlKCIMFdkd9XHIf7vIGDINc=',
  'content/en/lessons/2/02-capacita.md': '9v4iyF+54AS27CDX+Qbqp171+iDl7x3caWnAaPmpRpE=',
  'content/en/lessons/2/03-isolamento.md': 'uVA/fl4dlnTxohIGKyhtjksIkCMJ6Qx3e9ZppO5MRL8=',
  'content/en/lessons/2/04-controllo.md': 'D3X0973mXfjUgxoJXfHJUtSeHrrBkXT/qWOO5cneN9c=',
  'content/en/lessons/2/indice.json': 'N5d8gGf2+SXYA8Hor0H6XKrdXNPC7MfpA4v79uQH+wI=',
  'content/en/lessons/3/01-confinamento.md': 'M8/XJMlOjEKbga48bs83I32PB/6kpybVDrlQt+alYbE=',
  'content/en/lessons/3/02-tempo.md': 'Vbr58V2brpEAuMeshU4f/jmKcb5cFGor0QlDfjXplF8=',
  'content/en/lessons/3/03-cache.md': 'GvjMUw7m3xOD9jZnIQgGPqR7asjKzV2A5ytFiQ/zuBU=',
  'content/en/lessons/3/04-speculazione.md': 'ZNzxG/Kt5TUNEAsd57fjWnXC5d7eHzPDDtAgZHfSH3s=',
  'content/en/lessons/3/05-tempo-costante.md': 'pjrIE7ipwwjBZQ7WXQR2kcxnKsO0eSsjIYf9jU2OgH8=',
  'content/en/lessons/3/indice.json': 'fBzQ/yLYT3xQCvVgovP8h4olka8p8u4bRUdAruMQtNc=',
  'content/en/lessons/4/01-nomi.md': 'Lrg170Hi8K2k1sUQffdZt1Lea47BNqrWqT+NTOCDMPk=',
  'content/en/lessons/4/02-filtri.md': 'B2Fjmx1ssutR36x4732JEOOxN6g3UKopCCMjUnNk0Bw=',
  'content/en/lessons/4/03-certificati.md': 'yKAmgL+dX3xftv+gZzzsG6mouclIwAiJa/BNSP0Ce4M=',
  'content/en/lessons/4/04-negazione.md': 'NRk3jI9rWAHyDduJWa1T6YaNwtSkp1OPvMPQ1scIJMA=',
  'content/en/lessons/4/indice.json': 'oBx8d9oKdOo2iDIADO1IGXzQMiO64IzZ4riJj3f21vY=',
  'content/en/lessons/crittografia/01-indistinguibilita.md': 'OnLJ9Ihy7mUXR1usDWztdy099SMlCmhx0KO4dX1496Y=',
  'content/en/lessons/crittografia/02-impronte.md': 'xgXQXFRs/H5Djb8z6uLI+1JdXrYb0I4vlL6McWNUSOU=',
  'content/en/lessons/crittografia/03-autenticazione.md': '8CL0w52CMYKa3TNXOy8YeBrmAfvselx6NNi+IACP9sM=',
  'content/en/lessons/crittografia/04-firme.md': 'rtPA8aICj0bWng2Q5mdTqTMH/Nlh9a15pVj1C/4Lz/o=',
  'content/en/lessons/crittografia/05-logaritmo.md': 'LXd4UXsXtFy29tVF7Eg5OpbnME/ckis7dM6F4L/XCNg=',
  'content/en/lessons/crittografia/06-riduzioni.md': 'iFPJFRkHJuEcjW4+K7uTvQP+yI143EwZjUFhpzf81gA=',
  'content/en/lessons/crittografia/07-modelli.md': 'a/kkrhph/0ppfrAi+33xIOQvjbchYBSpaozB2nBpEd0=',
  'content/en/lessons/crittografia/indice.json': 'o3H9lSpI0StcwH2vqnRhE9NW09MsQVloHgQnHPWGptk=',
  'content/en/lessons/modelli/01-matrice-degli-accessi.md': 'Vj5kv7W66jbhxjalDmDR/FybYNgmhhUMG40HeUYT7Is=',
  'content/en/lessons/modelli/02-bell-e-lapadula.md': 'oijqzB/aWeXXO2NplxHNnMrwA2If6gsh4wTPHzwhAP0=',
  'content/en/lessons/modelli/03-biba.md': '+SjW434CVyRw6S6roboRGO5nr6eaI8TTj0IRkuldbxI=',
  'content/en/lessons/modelli/04-clark-e-wilson.md': '5PDixy9gNNzmz2MZBzI6b2hjjJgnEeItriB6lyYmIQE=',
  'content/en/lessons/modelli/05-non-interferenza.md': 'l4HMagd/LRFQyTW2pwphhWpwl/WNXcRSEoL6IbOxV9A=',
  'content/en/lessons/modelli/06-flusso-nei-programmi.md': 'FEI/O7O/j7wen5qL9knVdJztEsHTRbCU87uAHTYSLfk=',
  'content/en/lessons/modelli/indice.json': 'wQAHYA6aGLH2O0qAD5el4/Zrr1T50nQ0tVmCDZ9ESM8=',
  'content/en/lessons/origini/01-kerckhoffs.md': 'JJ08mkPqpzplzoHGuoCDghX4Z4pQTCaO28GhgA+GTJs=',
  'content/en/lessons/origini/02-shannon.md': 'Pxt0lR4eQbJoWLuhOPgt4YbhuFDzHskfR99EAAIbNWM=',
  'content/en/lessons/origini/03-multics.md': 'oF0iwcJ9j6T+I0pBuzSFIHIiA6TXwY2qXW0kBcGjKN0=',
  'content/en/lessons/origini/04-chiave-pubblica.md': 'EjcU9o147M1gukU05OKdSfLwB+LDW3Vy+Er8BhCW+p8=',
  'content/en/lessons/origini/05-morris.md': 'awxMpFj4qOZI698s21jhlB9i/eIo0fFpWOTwUSmp9ws=',
  'content/en/lessons/origini/06-ciberspazio.md': 'OIOpuqEbvYyjVGfq7R4ZIeRwhiRcLZz8vYwE29K9048=',
  'content/en/lessons/origini/indice.json': '+y0cACb+yu4nHTUJVATqeat8MfwZ/2Ap7d0azEgo/Z8=',
  'content/it/guida-flussi.md': 'vZe93twh89ipCji9ss5PUj7MrTZTtHcj9psfzpFyIKo=',
  'content/it/guida-permessi.md': 'hPhlmibBRAOt/wONxi729y0rj2DZEcGVhQvfB+q9O4Q=',
  'content/it/guida.md': 'N4VR5pp88IIbIwxerA9aGuf/TQcfuexrKX72T1tLnqs=',
  'content/it/lessons/0/01-che-cosa-significa-sicuro.md': 'Z4K9aranDFPyUqcC59EzYBfZNj72jhSKUsHnOJspFsw=',
  'content/it/lessons/0/02-saltzer-e-schroeder.md': 'v0oytCw5biuhw1QC94VRZCMRW1kvzodYXhpmdZFVAVU=',
  'content/it/lessons/0/03-il-rischio.md': 'ETSdVPV5azjKrdGZod6eWq0dRu8Lrpfrw16H+gjdRgU=',
  'content/it/lessons/0/04-di-chi-ci-si-fida.md': 'Xg6C2CCwhEIKsNM6lw7CxTe8lm1tSrayBpLviAsCpy4=',
  'content/it/lessons/0/indice.json': 'KHMhlj83O+Y5gG34Xz4nb/2KDQsINCkfx84d6qGlTuk=',
  'content/it/lessons/1/01-needham-schroeder.md': 'AaN4DLVwVeUkLlu9ba8CASUDElFvNNU1iRjSIrvM3fs=',
  'content/it/lessons/1/02-domanda-e-risposta.md': 'ygMQjXnfeZhwNOlgAMtr9fKJTocg8d4h+avG1PtOzrw=',
  'content/it/lessons/1/03-server-fidati.md': '2oBkezT/XYXFvmCpdrrRJ5UZl7dan2amLmT1fOTI9IQ=',
  'content/it/lessons/1/04-woo-e-lam.md': 'G3XNcCRvvFQxbKSZ14cFnXb4GFrWmtrAuzzgefyFINk=',
  'content/it/lessons/1/05-diffie-e-hellman.md': 'WsDB9zW+sL9TYBCpHY6jj7asS+0tfSurOZg/25DExqg=',
  'content/it/lessons/1/06-tls.md': 'hPDYk3cpeGz77Q3FSk95DqywwWZFN7o0a7XcW1J94jI=',
  'content/it/lessons/1/indice.json': '8PvZQL7iSFysoQKwOS6/qochkMHDZunqE7LZ3AXIH5c=',
  'content/it/lessons/2/01-autenticazione.md': 'gNSO1PtywVHdyUmCMD/Mpjl3z2vIs2/CF9uN44i6uaE=',
  'content/it/lessons/2/02-capacita.md': 'ujgsF2ycMJn2ebVKEMSMyALCz/jZS0XHbJs2NDXfBFI=',
  'content/it/lessons/2/03-isolamento.md': 'o+LCITtEf8/02M6n1VFEUmy77XFsvffh7mIMCnq/AC4=',
  'content/it/lessons/2/04-controllo.md': 'TdzLFhazBLeZM6kV8kch8GDTiNTNjgs8etAt+Hhp/vE=',
  'content/it/lessons/2/indice.json': 'mEcz2+Liq5Am/cu0kqmVNYkmPhrfwNfMFcTk5Abww3k=',
  'content/it/lessons/3/01-confinamento.md': 'fjcJXU8l6q/WktiFfeeQefzo6xoQrmJLgXTxodBqws8=',
  'content/it/lessons/3/02-tempo.md': '8ZiVnFYOKSNRW7NMdcE9tQo5gKSWa0PW1phXeVx9Qos=',
  'content/it/lessons/3/03-cache.md': '8LgOKqfSE/qczG91m9JkfqUoa+c7C1p/LeJgYFvocPQ=',
  'content/it/lessons/3/04-speculazione.md': '7bRN9dpFdqAcqgNuV33dB4D04adJ03sBfCS/dVFjc8g=',
  'content/it/lessons/3/05-tempo-costante.md': 'auRLGdeJg4NB/JgIiNB/g40+xLHP4JyPrErksTykr7Q=',
  'content/it/lessons/3/indice.json': 'aZ33fFQaPXbLydDlHxzQFG5bcP/vxP2m2WifB0RWpzo=',
  'content/it/lessons/4/01-nomi.md': '201wy44LkI4JtAEpO7CEH02DsUNli6SsR9pR1HTAEFc=',
  'content/it/lessons/4/02-filtri.md': 'U2t5lcetTTV+K0uCU0cb7ocUG6JnrFnKrv/zTBCn7VE=',
  'content/it/lessons/4/03-certificati.md': '8wyOnrXjD+fQVXUDnQBtMg+a4zeenBfQ6kbSjwxxu1w=',
  'content/it/lessons/4/04-negazione.md': 'E9DFyhb908/dyciX1PfETWWFsbN2bFSfBMTK+p4lWTE=',
  'content/it/lessons/4/indice.json': 'dMfPoJKz4lq1ip4ggOMLflx+1CUsw8KS6PIJ8KxooHk=',
  'content/it/lessons/crittografia/01-indistinguibilita.md': 'oxk8PvMlUap80rJC1Au+mLBvx/eHv7A+B18fMvzpTms=',
  'content/it/lessons/crittografia/02-impronte.md': 'wU88/6dLEP4umttAVwW3/pdk2SH6a9OBR1mQnZK3XZk=',
  'content/it/lessons/crittografia/03-autenticazione.md': 'ktJ6gQL3c7j/idR9MgNlHJJr/fgAAuqWg3bhhonmfD8=',
  'content/it/lessons/crittografia/04-firme.md': 't8HaSw0G2zTOSkRnHL4fnevguz5dTijt32UTm5voJCQ=',
  'content/it/lessons/crittografia/05-logaritmo.md': 'o6J4hab0OrLnbhIN9VQLyaL0Ox/fe/1L/+2iTPTy9AY=',
  'content/it/lessons/crittografia/06-riduzioni.md': 'kAau2ufQfGyOzl0erbp2cRp0f3bfbl6HnIKIz6qStaY=',
  'content/it/lessons/crittografia/07-modelli.md': '/cNUy0vuolPN9WyXpNAhTWGm5oUIMXE/YF7Xh5HoJNM=',
  'content/it/lessons/crittografia/indice.json': 'qxWL3bRSC86WR5mZ2UiVKffnsDoSJbpWru9suU8jxbo=',
  'content/it/lessons/modelli/01-matrice-degli-accessi.md': '0hcptHUpn0Poxvb83VXaPyCkrfpg+40IzthOWy/b0dk=',
  'content/it/lessons/modelli/02-bell-e-lapadula.md': '86mJ0pbsuRs2hF8hL3fb4eGRdZFIRAJyQOzliIBigQU=',
  'content/it/lessons/modelli/03-biba.md': 'eZ1oNxqPEPRys7ILLfnt35KZpUHggwwkR91HB0duCHg=',
  'content/it/lessons/modelli/04-clark-e-wilson.md': '0A39z4QDAcvRFpnUwvBYco8rdtTIepeCZx7a3kfDKGo=',
  'content/it/lessons/modelli/05-non-interferenza.md': 'Uw1DTHutSR+F1OstG4Kb4t+zuR/DWtvN4riUOubWNBU=',
  'content/it/lessons/modelli/06-flusso-nei-programmi.md': 'OK8UTu0k7WvPN0NLmTghnvfRican+5VfrsdazLdGxWk=',
  'content/it/lessons/modelli/indice.json': 'mftki9HjtlxTimeOa8/ylTqfS5MOmRHa/On9u7ShheA=',
  'content/it/lessons/origini/01-kerckhoffs.md': 'IeottX04eARp3H9+mF1l4sxwLzqOiHYJV2x941KD1CI=',
  'content/it/lessons/origini/02-shannon.md': 'cEpMJrGcshX1nxaxMstg8d02iBLdo5zWjMLKXZKcRTs=',
  'content/it/lessons/origini/03-multics.md': '+H4RXN5c0ssSSo4XbWtkj4W7fYiMuGFV7ZABy4yBfQc=',
  'content/it/lessons/origini/04-chiave-pubblica.md': 'zTWlJRca/dNNs7aLlnTasJKMkO8VLeNaDJEcgzvYTrg=',
  'content/it/lessons/origini/05-morris.md': '2ZvoUUdoj5RYXKftWrK+WJTIly1kkDSh/GGcJF4m1nw=',
  'content/it/lessons/origini/06-ciberspazio.md': 'Q2+223BKFPtwVrWyk/HwDGcfuVYr324NrHsPd9wX+00=',
  'content/it/lessons/origini/indice.json': 'AgSz4X2czIZm56G7XVVnmP+7Uu3mzimiB+XxRCk9ZDw=',
  'crediti.html': 'Ayc131fGWp29AZQmzR+xI/j5AlpidpcZVVCusyRZWUA=',
  'en/credits.html': 'ekKMOEfC5TizdCgRCz6nEO/4Zo1DH0aGUExhLC3bI8E=',
  'en/index.html': 'guh/ragybIpHwN2lK9820spn+FYluCem8Jk3UHHbPh8=',
  'en/lab.html': '4Xa8D26jT3Ge3pHsykY27Zfi3IpXqBBmYLBa6QBGYsA=',
  'en/manifest.webmanifest': 'dsnS3bmjOietCg7Rvk7WeLaZap832kxXmIVkMeViU9Q=',
  'index.html': 'YnBNGS/kbLD2DTYgbIxKg+OjGNWvNhkTo2ebggJGN6k=',
  'lab.html': 'qdBVZ0RtsANbugwhOHL/4epZPI3BniMOBRyahwpuiR0=',
  'manifest.webmanifest': 'Evr2Kpz+jRoBqT+PYTgdabuMwlwUiQbhgWJq9PQTo78=',
};
