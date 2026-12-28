// The copy of the site that works without a network: sw.js looks after it.
import { it } from './i18n.mjs';

const ROOT = new URL('../../', import.meta.url).href;
export async function offline() {
  if (!('serviceWorker' in navigator) || location.protocol !== 'https:') return;
  const status = document.getElementById('offline');
  const show = text => {
    if (!status) return;
    status.hidden = false;
    status.textContent = text;
  };
  const failed = it`La copia per l’uso senza rete non è disponibile. Puoi continuare a leggere online.`;
  try {
    const registration = await navigator.serviceWorker.register(ROOT + 'sw.js', { scope: ROOT });
    if (!status) return;
    const worker = registration.active ?? registration.waiting ?? registration.installing;
    if (!worker) return show(failed);
    const update = () => {
      if (worker.state === 'activated') show(it`Il sito è pronto per l’uso senza rete.`);
      else if (worker.state === 'redundant') show(failed);
      else show(it`Preparazione della copia per l’uso senza rete. Lascia aperta la pagina fino al termine.`);
    };
    worker.addEventListener('statechange', update);
    update();
  } catch {
    show(failed);
  }
}
