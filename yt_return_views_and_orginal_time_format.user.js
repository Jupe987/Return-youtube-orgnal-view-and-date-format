// ==UserScript==
// @name         yt_return_views_and_orginal_time_format
// @namespace    http://tampermonkey.net/
// @version      2026-08-14
// @description  yt_return_views_and_orginal_time_format!
// @match        https://www.youtube.com/*
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  const isLikelyViewCount = (text) => {
    // Matches: 123, 1.2K, 66K, 3.4M, etc.
    return /^\d+(\.\d+)?\s?[KMB]?$/i.test(text.trim());
  };
   //not used
  const isLikelyHR = (text) => {
    return /^\d+(\.\d+)?\s?[KMB]?$/i.test(text.trim());
  };

  const alreadyHandled = (el) => el.dataset.viewsFixed === "1";

  const markHandled = (el) => el.dataset.viewsFixed = "1";

  const alreadyHandled_time_ago = (el) => el.dataset.time_agoFixed === "1";

  const markHandledtime = (el) => el.dataset.time_agoFixed = "1";

  const processElement = (el) => {
    if (!el || alreadyHandled(el)) return;
    //if(alreadyHandled_time_ago) return;

    const text = el.textContent.trim();

    if (text.length < 12) {
        if (el.textContent.includes('hr ago')) {
            if (/\b1\b/.test(el.textContent)) {
                el.textContent = el.textContent.replace(/\bhr\b/g, ' hour');
                markHandledtime(el);
            }
            else{
            el.textContent = el.textContent.replace(/\bhr\b/g, ' hours');
            markHandledtime(el);
            }

        }
        if (el.textContent.includes('wk ago')){
            el.textContent = el.textContent.replace(/\bwk\b/g, ' weeks');
            markHandledtime(el);
        }
        if (el.textContent.includes('mo ago')) {
            if (/\b1\b/.test(el.textContent)) {
                el.textContent = el.textContent.replace(/\bmo\b/g, ' month');
                markHandledtime(el);
            }
//              if (el.textContent.includes('11')) {
//                  el.textContent = el.textContent.replace(/\bmo\b/g, ' months');
//              }
             else{
             el.textContent = el.textContent.replace(/\bmo\b/g, ' months');
                 markHandledtime(el);
             }

        }

         if (el.textContent.includes('yr ago')){
             if (el.textContent.includes('1')) {
                 el.textContent = el.textContent.replace(/\byr\b/g, ' year');
                 markHandledtime(el);
             }
             else{
             el.textContent = el.textContent.replace(/\byr\b/g, ' years');
                 markHandledtime(el);
             }

         }
    }

    // Only modify short numeric strings
    if (text.length < 10 && isLikelyViewCount(text)) {

      // Avoid subscriber counts (rough heuristic)
      const parentText = el.parentElement?.textContent || "";
      if (/subscriber/i.test(parentText)) return;

      el.textContent = text + " views";
      markHandled(el);
    }
  };

  const scan = () => {
    // -----------div block often changes if broken fix here---------------
    // Target YouTube metadata areas (more precise than whole DOM) for ytd-video-meta-block'
    //this can be refinded so short likse dont show as view sometimes but litte slower
    // also channel bages dont work
    // div.yt-lockup-metadata-view-model__metadata ,
    document.querySelectorAll(
      'div.ytContentMetadataViewModelMetadataRow, [role="text"] '
    ).forEach(processElement);
  };

  // Initial run
  scan();

  // Watch for dynamic content
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach(node => {
        if (node.nodeType === 1) {
          scan();
        }
      });
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

})();