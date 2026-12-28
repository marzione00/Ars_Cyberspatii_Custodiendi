// Runs before every other script of the page. The policy of the page (trusted-types) refuses any text that would become
// code or markup, unless it passes from here: only sw.js can start, and text can only be read by a parser that runs
// nothing. No other script can create a policy of its own.
(() => {
  'use strict';
  if (!window.trustedTypes?.createPolicy) return;
  const worker = new URL('../../sw.js', document.currentScript.src).href;
  window.trustedTypes.createPolicy('default', {
    createScriptURL: text => (new URL(text, document.baseURI).href === worker ? worker : null),
    createHTML: (text, type, sink) => (sink === 'DOMParser parseFromString' ? text : null),
  });
})();
