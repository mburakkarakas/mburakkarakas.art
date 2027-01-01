/* ==========================================================================
   HEADER BRAND TYPEWRITER — mburakkarakas.art (#cc0000 + #ffffff)
   DOMContentLoaded üzerinde (preloader sonrası görünür olunca) soldan sağa
   harf harf daktilo açılışı (0.45s, harf başına ~26ms); yatay genişlik sizer ile kilitlidir.
   ========================================================================== */
(function () {
    'use strict';

    const BRAND_NAME = 'mburakkarakas';
    const BRAND_TLD = '.art';
    const FULL_TEXT = BRAND_NAME + BRAND_TLD;
    const DURATION_MS = 450;

    function initBrandTypewriter() {
        const logoText = document.querySelector('header .logo-text');
        if (!logoText) return;

        const liveEl = logoText.querySelector('.logo-brand-live');
        if (!liveEl) return;

        const nameSpan = liveEl.querySelector('.brand-name');
        const tldSpan = liveEl.querySelector('.brand-tld');
        if (!nameSpan || !tldSpan) return;

        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            nameSpan.textContent = BRAND_NAME;
            tldSpan.textContent = BRAND_TLD;
            return;
        }

        let started = false;

        function renderCount(count) {
            const nameLen = Math.min(count, BRAND_NAME.length);
            const tldLen = Math.max(0, count - BRAND_NAME.length);
            nameSpan.textContent = BRAND_NAME.slice(0, nameLen);
            tldSpan.textContent = BRAND_TLD.slice(0, tldLen);
        }

        function startTyping() {
            if (started) return;
            started = true;
            renderCount(0);

            const startTime = performance.now();
            const totalChars = FULL_TEXT.length;

            function tick(now) {
                const elapsed = now - startTime;
                const progress = Math.min(1, Math.max(0, elapsed / DURATION_MS));
                const count = progress >= 1 ? totalChars : Math.floor(progress * totalChars);
                renderCount(count);

                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    renderCount(totalChars);
                }
            }

            requestAnimationFrame(tick);
        }

        // Sayfa preloader'ı kapanıp body.mbk-reveal eklendiğinde daktilo tam görünürken başlasın
        if (document.body.classList.contains('mbk-reveal')) {
            startTyping();
            return;
        }

        renderCount(0);

        const observer = new MutationObserver(function () {
            if (document.body.classList.contains('mbk-reveal')) {
                observer.disconnect();
                setTimeout(startTyping, 120);
            }
        });
        observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

        // Preloader olmayan/atlanan durumlar için güvenli yedek başlatıcı
        setTimeout(function () {
            if (!started) {
                observer.disconnect();
                startTyping();
            }
        }, 3200);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBrandTypewriter);
    } else {
        initBrandTypewriter();
    }
})();
