// ==UserScript==
// @name         InsideEVs Modal/Nudge Overlay Hider
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Hides .fEy1Z2XT, ._1H-CWKXO, and .ehHIDtF- fixed overlays on insideevs.com
// @match        *://*.insideevs.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const selectors = ['.fEy1Z2XT', '._1H-CWKXO', '.ehHIDtF-'];

    const style = document.createElement('style');
    style.textContent = `
        ${selectors.join(', ')} {
            display: none !important;
            visibility: hidden !important;
            pointer-events: none !important;
        }
    `;
    (document.head || document.documentElement).appendChild(style);

    const removeOverlays = () => {
        document.querySelectorAll(selectors.join(', ')).forEach((el) => el.remove());
        if (document.documentElement?.style.overflow === 'hidden') {
            document.documentElement.style.overflow = '';
        }
        if (document.body?.style.overflow === 'hidden') {
            document.body.style.overflow = '';
        }
    };

    new MutationObserver(removeOverlays).observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'class']
    });
})();
