// ==UserScript==
// @name         YouTube Volume Display
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Display YouTube volume on the page
// @match        https://www.youtube.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    let volumeObserver = null;
    let currentPanel = null;

    // Create the display
//     const display = document.createElement('div');

//     display.textContent = 'Volume: --%';

//     Object.assign(display.style, {
//         position: 'fixed',
//         top: '20px',
//         right: '20px',
//         zIndex: '999999',
//         padding: '8px 12px',
//         background: 'rgba(0, 0, 0, 0.8)',
//         color: 'white',
//         fontSize: '16px',
//         fontFamily: 'Arial, sans-serif',
//         borderRadius: '4px',
//         pointerEvents: 'none'
//     });

    //document.body.appendChild(display);

    function updateDisplay(panel) {
        const value = panel.getAttribute('aria-valuenow');
        //if (panel.textContent.includes("Volume") && value !== null) {
        //    panel.textContent = panel.textContent.replace("Volume", `Volume: ${value}%`);
        //}

        if (value !== null) {
            //display.textContent = `Volume: ${value}%`;
            panel.setAttribute('data-tooltip-title', `Volume: ${value}%`);
        }
    }

    function attachVolumeObserver() {
        const panel = document.querySelector('.ytp-volume-panel');

        if (!panel || panel === currentPanel) {
            return;
        }

        // Disconnect observer from old player
        if (volumeObserver) {
            volumeObserver.disconnect();
        }

        currentPanel = panel;

        // Display current value immediately
        updateDisplay(panel);

        // Watch for volume changes
        volumeObserver = new MutationObserver(() => {
            updateDisplay(panel);
        });

        volumeObserver.observe(panel, {
            attributes: true,
            attributeFilter: ['aria-valuenow']
        });
    }

    // YouTube dynamically changes its page/player
    const pageObserver = new MutationObserver(() => {
        attachVolumeObserver();
    });

    pageObserver.observe(document.body, {
        childList: true,
        subtree: true
    });

    // Try immediately
    attachVolumeObserver();

})();