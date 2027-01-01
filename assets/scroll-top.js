/* ==========================================================================
   MBK SCROLL-TO-TOP — KAYDIRMA EŞİĞİ (>360px), RADYO/DOCK ÇAKIŞMA KORUMASI
   VE MODAL AÇIKKEN GİZLEME
   ========================================================================== */
(function () {
    'use strict';

    const SCROLL_THRESHOLD = 360;

    function initScrollTopButton() {
        if (document.getElementById('mbk-scroll-top')) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'mbk-scroll-top';
        btn.className = 'mbk-scroll-top';
        btn.setAttribute('aria-label', 'Yukarı çık');
        btn.setAttribute('tabindex', '-1');
        btn.innerHTML =
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">' +
                '<line x1="12" y1="19" x2="12" y2="5"></line>' +
                '<polyline points="6 11 12 5 18 11"></polyline>' +
            '</svg>';

        document.body.appendChild(btn);

        const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        let rafPending = false;

        function computeSafeBottomOffset() {
            const vh = window.innerHeight || document.documentElement.clientHeight || 0;
            let highestBottomBand = 0;

            const dock = document.querySelector('.ambient-audio-dock');
            if (dock) {
                const style = window.getComputedStyle(dock);
                if (style.display !== 'none' && style.visibility !== 'hidden') {
                    const rect = dock.getBoundingClientRect();
                    if (rect.height > 0) {
                        const occupied = Math.max(0, vh - rect.top);
                        if (occupied > highestBottomBand) highestBottomBand = occupied;
                    }
                }
            }

            const radio = document.getElementById('mbk-radio-player');
            if (radio) {
                const style = window.getComputedStyle(radio);
                if (style.display !== 'none' && style.visibility !== 'hidden') {
                    const rect = radio.getBoundingClientRect();
                    if (rect.height > 0) {
                        const occupied = Math.max(0, vh - rect.top);
                        if (occupied > highestBottomBand) highestBottomBand = occupied;
                    }
                }
            }

            const gap = window.innerWidth <= 768 ? 16 : 18;
            const bottomPx = Math.max(24, Math.ceil(highestBottomBand + gap));
            btn.style.setProperty('--mbk-scroll-top-bottom', bottomPx + 'px');
        }

        function isBlockedByOverlay() {
            return (
                document.body.classList.contains('pa-modal-open') ||
                document.body.classList.contains('aa-modal-open') ||
                document.body.classList.contains('menu-open')
            );
        }

        function syncVisibility() {
            rafPending = false;
            const shouldShow = window.scrollY > SCROLL_THRESHOLD && !isBlockedByOverlay();
            btn.classList.toggle('is-visible', shouldShow);
            btn.setAttribute('tabindex', shouldShow ? '0' : '-1');
            btn.setAttribute('aria-hidden', shouldShow ? 'false' : 'true');
        }

        function onScroll() {
            if (!rafPending) {
                rafPending = true;
                requestAnimationFrame(syncVisibility);
            }
        }

        function onResize() {
            computeSafeBottomOffset();
            onScroll();
        }

        btn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: reducedMotionQuery.matches ? 'auto' : 'smooth'
            });
        });

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });
        window.addEventListener('load', function () {
            computeSafeBottomOffset();
            syncVisibility();
        }, { passive: true });

        // Modal (Primitivist Anadolu / ASCII ANATOLIA) veya mobil menü sınıf değişimini anında yakala
        const bodyObserver = new MutationObserver(function () {
            syncVisibility();
        });
        bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

        computeSafeBottomOffset();
        syncVisibility();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollTopButton);
    } else {
        initScrollTopButton();
    }
})();
