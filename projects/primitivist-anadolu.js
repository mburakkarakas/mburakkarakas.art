/* ==========================================================================
   PRIMITIVIST ANADOLU — MODAL, TEMİZ URL & ÖZEL KIRMIZI VİDEO OYNATICI
   ========================================================================== */
(function () {
    'use strict';

    const PA_PROJECTS_URL = '/projects';
    const PA_SERIES_URL = '/projects/Primitivist-Anadolu';
    const PA_STORAGE_KEY = 'mbk_pa_deep_link';

    /* Mevcut medya dosyaları birebir adlarıyla; Munzur videosu eklendiğinde
       video ve timelapseSlug alanlarını doldurmak yeterlidir. */
    const PA_ARTWORKS = [
        {
            slug: 'ala-koylu',
            title: 'AlaKöylü',
            cover: '/projects/Primitivist-Anadolu/AlaKöylü/ala-köylü-kapak.png',
            coverCanvas: 'standard',
            artwork: '/projects/Primitivist-Anadolu/AlaKöylü/ala-köylü.png',
            video: '/projects/Primitivist-Anadolu/AlaKöylü/ala-köylü-timelapse.mp4',
            timelapseSlug: 'ala-koylu-timelapse'
        },
        {
            slug: 'hatun',
            title: 'Hatun',
            cover: '/projects/Primitivist-Anadolu/Hatun/hatun-kapak.png',
            coverCanvas: 'tall',
            artwork: '/projects/Primitivist-Anadolu/Hatun/hatun.png',
            video: '/projects/Primitivist-Anadolu/Hatun/hatun-timelapse.mp4',
            timelapseSlug: 'hatun-timelapse'
        },
        {
            slug: 'lazuri',
            title: 'Lazuri',
            cover: '/projects/Primitivist-Anadolu/Lazuri/lazuri-kapak.png',
            coverCanvas: 'tall',
            artwork: '/projects/Primitivist-Anadolu/Lazuri/lazuri.png',
            video: '/projects/Primitivist-Anadolu/Lazuri/lazuri-timelapse.mp4',
            timelapseSlug: 'lazuri-timelapse'
        },
        {
            slug: 'munzur',
            title: 'Munzur',
            cover: '/projects/Primitivist-Anadolu/Munzur/munzur-kapak.png',
            coverCanvas: 'standard',
            artwork: '/projects/Primitivist-Anadolu/Munzur/munzur.png',
            video: null, // İleride '/projects/Primitivist-Anadolu/Munzur/munzur-timelapse.mp4' eklendiğinde otomatik aktif olur
            timelapseSlug: null // İleride 'munzur-timelapse'
        }
    ];

    const SVG_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>';
    const SVG_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
    const SVG_VOL_HIGH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    const SVG_VOL_LOW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>';
    const SVG_VOL_MUTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';

    const triggerEl = document.getElementById('pa-showcase-trigger');
    const modalEl = document.getElementById('pa-modal');
    if (!triggerEl || !modalEl) return;

    const backBtn = document.getElementById('pa-back-btn');
    const closeBtn = document.getElementById('pa-close-btn');
    const metaEl = document.getElementById('pa-topbar-meta');
    const galleryView = document.getElementById('pa-gallery-view');
    const galleryGrid = document.getElementById('pa-gallery-grid');
    const detailView = document.getElementById('pa-detail-view');
    const slideTrack = document.getElementById('pa-slide-track');
    const artworkImg = document.getElementById('pa-artwork-img');
    const artworkSpinner = document.getElementById('pa-artwork-spinner');
    const arrowPrev = document.getElementById('pa-arrow-prev');
    const arrowNext = document.getElementById('pa-arrow-next');

    // Özel video oynatıcı elemanları
    const videoPlayer = document.getElementById('pa-video-player');
    const videoWrap = document.getElementById('pa-video-wrap');
    const videoEl = document.getElementById('pa-video-el');
    const centerPlayBtn = document.getElementById('pa-video-center-play');
    const playPauseBtn = document.getElementById('pa-play-pause');
    const timelineEl = document.getElementById('pa-timeline');
    const bufferedEl = document.getElementById('pa-timeline-buffered');
    const progressEl = document.getElementById('pa-timeline-progress');
    const thumbEl = document.getElementById('pa-timeline-thumb');
    const timeDisplayEl = document.getElementById('pa-time-display');
    const muteBtn = document.getElementById('pa-mute-btn');
    const volumeSlider = document.getElementById('pa-volume-slider');

    const state = {
        open: false,
        view: 'gallery', // 'gallery' | 'detail'
        currentArtwork: null,
        media: 'artwork', // 'artwork' | 'timelapse'
        loadedVideoSrc: null,
        lastVolume: 1,
        isSeeking: false
    };

    function safeUrl(path) {
        return path ? encodeURI(path) : '';
    }

    function updateUrl(cleanPath) {
        try {
            if (window.location.pathname !== cleanPath || window.location.search) {
                window.history.replaceState(null, '', cleanPath);
            }
        } catch (err) {
            // file:// önizlemesi gibi durumlarda sessizce devam et
        }
    }

    function formatTime(seconds) {
        if (!isFinite(seconds) || seconds < 0) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return mins + ':' + (secs < 10 ? '0' + secs : secs);
    }

    function updateVolumeUI() {
        const vol = videoEl.muted ? 0 : videoEl.volume;
        const pct = Math.round(vol * 100);
        volumeSlider.value = String(vol);
        volumeSlider.style.background = `linear-gradient(to right, var(--pa-red) 0%, var(--pa-red) ${pct}%, rgba(255,255,255,0.24) ${pct}%)`;

        if (videoEl.muted || vol === 0) {
            muteBtn.innerHTML = SVG_VOL_MUTE;
            muteBtn.setAttribute('aria-label', 'Sesi aç');
        } else if (vol < 0.5) {
            muteBtn.innerHTML = SVG_VOL_LOW;
            muteBtn.setAttribute('aria-label', 'Sessize al');
        } else {
            muteBtn.innerHTML = SVG_VOL_HIGH;
            muteBtn.setAttribute('aria-label', 'Sessize al');
        }
    }

    function updatePlayUI() {
        const playing = !videoEl.paused && !videoEl.ended;
        videoPlayer.classList.toggle('is-playing', playing);
        playPauseBtn.innerHTML = playing ? SVG_PAUSE : SVG_PLAY;
        playPauseBtn.setAttribute('aria-label', playing ? 'Duraklat' : 'Oynat');
    }

    function updateTimelineUI() {
        const dur = isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : 0;
        const cur = isFinite(videoEl.currentTime) ? videoEl.currentTime : 0;
        const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;

        progressEl.style.width = pct + '%';
        thumbEl.style.left = pct + '%';
        timeDisplayEl.textContent = formatTime(cur) + ' / ' + formatTime(dur);

        if (dur > 0 && videoEl.buffered && videoEl.buffered.length > 0) {
            const bufEnd = videoEl.buffered.end(videoEl.buffered.length - 1);
            const bufPct = Math.min(100, Math.max(0, (bufEnd / dur) * 100));
            bufferedEl.style.width = bufPct + '%';
        } else {
            bufferedEl.style.width = '0%';
        }
    }

    function resetVideo(unloadSource) {
        if (!videoEl) return;
        videoEl.pause();
        try {
            videoEl.currentTime = 0;
        } catch (err) {}
        if (unloadSource) {
            videoEl.removeAttribute('src');
            videoEl.load();
            state.loadedVideoSrc = null;
        }
        updatePlayUI();
        updateTimelineUI();
    }

    function ensureVideoLoaded(item) {
        if (!item || !item.video) return;
        const targetSrc = safeUrl(item.video);
        if (state.loadedVideoSrc !== targetSrc) {
            videoEl.pause();
            videoEl.src = targetSrc;
            videoEl.load();
            state.loadedVideoSrc = targetSrc;
            updatePlayUI();
            updateTimelineUI();
        }
    }

    function toggleVideoPlay() {
        if (!state.currentArtwork || !state.currentArtwork.video) return;
        ensureVideoLoaded(state.currentArtwork);
        if (videoEl.paused || videoEl.ended) {
            videoEl.play().catch(function () {});
        } else {
            videoEl.pause();
        }
    }

    function seekFromClientX(clientX) {
        const rect = timelineEl.getBoundingClientRect();
        if (!rect.width) return;
        const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        const dur = isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : 0;
        if (dur > 0) {
            videoEl.currentTime = ratio * dur;
        }
        progressEl.style.width = (ratio * 100) + '%';
        thumbEl.style.left = (ratio * 100) + '%';
        timeDisplayEl.textContent = formatTime(ratio * dur) + ' / ' + formatTime(dur);
    }

    let staggerTimer = null;

    function triggerGalleryStagger() {
        if (staggerTimer) {
            clearTimeout(staggerTimer);
            staggerTimer = null;
        }
        galleryGrid.classList.remove('is-entering');
        void galleryGrid.offsetWidth;
        galleryGrid.classList.add('is-entering');
        staggerTimer = setTimeout(function () {
            galleryGrid.classList.remove('is-entering');
            staggerTimer = null;
        }, 900);
    }

    // Kapak kartlarını DOM'a yerleştir (Logo/ listelenmez; ~90ms kademeli giriş)
    function buildGallery() {
        galleryGrid.innerHTML = '';
        PA_ARTWORKS.forEach(function (item, idx) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'pa-cover-card';
            btn.style.setProperty('--pa-delay', (idx * 90) + 'ms');
            btn.setAttribute('aria-label', item.title);

            const stage = document.createElement('div');
            stage.className = 'pa-cover-stage';

            const frame = document.createElement('div');
            frame.className = 'pa-cover-frame';

            const img = document.createElement('img');
            img.className = 'pa-cover-img';
            img.src = safeUrl(item.cover);
            img.alt = item.title;
            img.setAttribute('data-canvas', item.coverCanvas || 'standard');
            img.loading = 'lazy';
            img.decoding = 'async';
            img.setAttribute('draggable', 'false');

            frame.appendChild(img);
            stage.appendChild(frame);

            const caption = document.createElement('div');
            caption.className = 'pa-cover-caption';

            const idxSpan = document.createElement('span');
            idxSpan.className = 'pa-cover-index';
            idxSpan.textContent = '0' + (idx + 1);

            const titleSpan = document.createElement('span');
            titleSpan.className = 'pa-cover-title';
            titleSpan.textContent = item.title;

            caption.appendChild(idxSpan);
            caption.appendChild(titleSpan);

            btn.appendChild(stage);
            btn.appendChild(caption);
            btn.addEventListener('click', function () {
                openArtwork(item.slug, 'artwork', false);
            });
            galleryGrid.appendChild(btn);
        });
    }

    function updateArrowsAndMeta() {
        if (state.view === 'gallery') {
            backBtn.hidden = true;
            metaEl.textContent = 'PRIMITIVIST ANADOLU';
            return;
        }

        backBtn.hidden = false;
        const item = state.currentArtwork;
        if (!item) return;

        const hasVideo = Boolean(item.video && item.timelapseSlug);
        detailView.classList.toggle('no-video', !hasVideo);

        if (state.media === 'timelapse' && hasVideo) {
            metaEl.textContent = item.title + ' — TIMELAPSE';
            arrowPrev.classList.remove('is-inactive');
            arrowNext.classList.add('is-inactive');
        } else {
            metaEl.textContent = item.title;
            arrowPrev.classList.add('is-inactive');
            arrowNext.classList.toggle('is-inactive', !hasVideo);
        }
    }

    function openModalShell() {
        if (!state.open) {
            state.open = true;
            modalEl.classList.add('is-open');
            modalEl.setAttribute('aria-hidden', 'false');
            document.body.classList.add('pa-modal-open');
            if (typeof window.checkHeaderOverlap === 'function') {
                window.checkHeaderOverlap();
            }
        }
    }

    function openSeriesModal(skipUrlUpdate) {
        openModalShell();
        resetVideo(false);
        state.view = 'gallery';
        state.currentArtwork = null;
        state.media = 'artwork';

        galleryView.hidden = false;
        detailView.hidden = true;
        slideTrack.classList.remove('is-timelapse');
        updateArrowsAndMeta();
        triggerGalleryStagger();

        if (!skipUrlUpdate) {
            updateUrl(PA_SERIES_URL);
        }
    }

    function openArtwork(slug, initialMedia, instant) {
        const item = PA_ARTWORKS.find(function (a) { return a.slug === slug; });
        if (!item) {
            openSeriesModal(false);
            return;
        }

        const hasVideo = Boolean(item.video && item.timelapseSlug);
        const targetMedia = (initialMedia === 'timelapse' && hasVideo) ? 'timelapse' : 'artwork';

        openModalShell();
        resetVideo(true);

        state.view = 'detail';
        state.currentArtwork = item;
        state.media = targetMedia;

        galleryView.hidden = true;
        detailView.hidden = false;

        // Asıl eser görselini yükle (kırpılmasız, orijinal oranında)
        const artworkUrl = safeUrl(item.artwork);
        if (artworkImg.getAttribute('data-loaded-src') !== artworkUrl) {
            artworkImg.classList.remove('is-loaded');
            artworkSpinner.hidden = false;
            artworkImg.onload = function () {
                artworkImg.setAttribute('data-loaded-src', artworkUrl);
                artworkImg.classList.add('is-loaded');
                artworkSpinner.hidden = true;
            };
            artworkImg.onerror = function () {
                artworkSpinner.hidden = true;
            };
            artworkImg.alt = item.title;
            artworkImg.src = artworkUrl;
            if (artworkImg.complete && artworkImg.naturalWidth > 0) {
                artworkImg.setAttribute('data-loaded-src', artworkUrl);
                artworkImg.classList.add('is-loaded');
                artworkSpinner.hidden = true;
            }
        } else {
            artworkImg.classList.add('is-loaded');
            artworkSpinner.hidden = true;
        }

        if (instant) {
            slideTrack.classList.add('no-transition');
        }
        slideTrack.classList.toggle('is-timelapse', targetMedia === 'timelapse');
        if (instant) {
            void slideTrack.offsetWidth;
            slideTrack.classList.remove('no-transition');
        }

        if (targetMedia === 'timelapse' && hasVideo) {
            ensureVideoLoaded(item);
        }

        updateArrowsAndMeta();

        const targetUrl = (targetMedia === 'timelapse' && hasVideo)
            ? PA_SERIES_URL + '/' + item.timelapseSlug
            : PA_SERIES_URL + '/' + item.slug;
        updateUrl(targetUrl);
    }

    function goToTimelapse() {
        const item = state.currentArtwork;
        if (!state.open || state.view !== 'detail' || !item || !item.video || !item.timelapseSlug) return;
        if (state.media === 'timelapse') return;

        state.media = 'timelapse';
        ensureVideoLoaded(item);
        slideTrack.classList.add('is-timelapse');
        updateArrowsAndMeta();
        updateUrl(PA_SERIES_URL + '/' + item.timelapseSlug);
    }

    function goToArtwork() {
        const item = state.currentArtwork;
        if (!state.open || state.view !== 'detail' || !item) return;
        if (state.media === 'artwork') return;

        videoEl.pause();
        state.media = 'artwork';
        slideTrack.classList.remove('is-timelapse');
        updateArrowsAndMeta();
        updateUrl(PA_SERIES_URL + '/' + item.slug);
    }

    function closeModal() {
        if (!state.open) return;
        resetVideo(false);
        state.open = false;
        state.view = 'gallery';
        state.currentArtwork = null;
        state.media = 'artwork';

        modalEl.classList.remove('is-open');
        modalEl.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('pa-modal-open');
        document.body.classList.remove('pa-video-hover');
        updateUrl(PA_PROJECTS_URL);

        if (typeof window.checkHeaderOverlap === 'function') {
            window.checkHeaderOverlap();
        }
    }

    // --- OLAY DİNLEYİCİLERİ ---
    triggerEl.addEventListener('click', function () {
        openSeriesModal(false);
    });

    triggerEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openSeriesModal(false);
        }
    });

    backBtn.addEventListener('click', function () {
        openSeriesModal(false);
    });

    closeBtn.addEventListener('click', closeModal);

    // Koyu arka planın dış alanına tıklayınca kapat
    modalEl.addEventListener('click', function (e) {
        if (e.target === modalEl) {
            closeModal();
            return;
        }
        if (
            e.target.closest('#pa-modal-body') &&
            !e.target.closest('.pa-cover-card, .pa-artwork-img, .pa-video-player, .pa-slide-arrow')
        ) {
            closeModal();
        }
    });

    arrowNext.addEventListener('click', goToTimelapse);
    arrowPrev.addEventListener('click', goToArtwork);

    window.addEventListener('keydown', function (e) {
        if (!state.open) return;
        if (e.key === 'Escape') {
            e.preventDefault();
            closeModal();
        } else if (state.view === 'detail' && e.key === 'ArrowRight') {
            goToTimelapse();
        } else if (state.view === 'detail' && e.key === 'ArrowLeft') {
            goToArtwork();
        } else if (state.view === 'detail' && state.media === 'timelapse' && e.key === ' ') {
            if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
            e.preventDefault();
            toggleVideoPlay();
        }
    });

    // Özel video oynatıcı etkileşimleri
    videoWrap.addEventListener('click', function (e) {
        if (e.target === centerPlayBtn || centerPlayBtn.contains(e.target)) return;
        toggleVideoPlay();
    });
    centerPlayBtn.addEventListener('click', toggleVideoPlay);
    playPauseBtn.addEventListener('click', toggleVideoPlay);

    videoPlayer.addEventListener('mouseenter', function () {
        document.body.classList.add('pa-video-hover');
    });
    videoPlayer.addEventListener('mouseleave', function () {
        document.body.classList.remove('pa-video-hover');
    });

    videoEl.addEventListener('play', updatePlayUI);
    videoEl.addEventListener('pause', updatePlayUI);
    videoEl.addEventListener('ended', updatePlayUI);
    videoEl.addEventListener('loadedmetadata', updateTimelineUI);
    videoEl.addEventListener('timeupdate', function () {
        if (!state.isSeeking) updateTimelineUI();
    });
    videoEl.addEventListener('progress', updateTimelineUI);
    videoEl.addEventListener('volumechange', updateVolumeUI);

    // YouTube tarzı tıklanabilir & sürüklenebilir zaman çizelgesi (fare + dokunmatik)
    timelineEl.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        state.isSeeking = true;
        timelineEl.classList.add('is-seeking');
        if (timelineEl.setPointerCapture) {
            try { timelineEl.setPointerCapture(e.pointerId); } catch (err) {}
        }
        seekFromClientX(e.clientX);
    });

    timelineEl.addEventListener('pointermove', function (e) {
        if (!state.isSeeking) return;
        seekFromClientX(e.clientX);
    });

    function endSeek(e) {
        if (!state.isSeeking) return;
        state.isSeeking = false;
        timelineEl.classList.remove('is-seeking');
        if (timelineEl.releasePointerCapture) {
            try { timelineEl.releasePointerCapture(e.pointerId); } catch (err) {}
        }
        updateTimelineUI();
    }

    timelineEl.addEventListener('pointerup', endSeek);
    timelineEl.addEventListener('pointercancel', endSeek);

    // Ses açma / kısma & sessize alma
    muteBtn.addEventListener('click', function () {
        if (videoEl.muted || videoEl.volume === 0) {
            videoEl.muted = false;
            videoEl.volume = state.lastVolume > 0 ? state.lastVolume : 0.8;
        } else {
            state.lastVolume = videoEl.volume > 0 ? videoEl.volume : 0.8;
            videoEl.muted = true;
        }
        updateVolumeUI();
    });

    volumeSlider.addEventListener('input', function () {
        const val = parseFloat(volumeSlider.value);
        if (!isNaN(val)) {
            videoEl.volume = Math.min(1, Math.max(0, val));
            videoEl.muted = videoEl.volume === 0;
            if (videoEl.volume > 0) state.lastVolume = videoEl.volume;
            updateVolumeUI();
        }
    });

    // --- DERİN BAĞLANTI (DOĞRUDAN TEMİZ URL / SAYFA YENİLEME) ---
    function resolveRouteToken(token) {
        if (!token) return null;
        const clean = String(token).replace(/^\/+|\/+$/g, '');
        if (clean === 'series' || clean === 'projects/Primitivist-Anadolu') {
            return { view: 'gallery' };
        }
        const shortSlug = clean.replace(/^projects\/Primitivist-Anadolu\//i, '');
        for (let i = 0; i < PA_ARTWORKS.length; i++) {
            const item = PA_ARTWORKS[i];
            if (shortSlug === item.slug) {
                return { view: 'detail', slug: item.slug, media: 'artwork' };
            }
            if (item.timelapseSlug && shortSlug === item.timelapseSlug) {
                return { view: 'detail', slug: item.slug, media: 'timelapse' };
            }
        }
        return null;
    }

    function applyInitialDeepLink() {
        let route = null;

        try {
            const raw = sessionStorage.getItem(PA_STORAGE_KEY);
            if (raw) {
                sessionStorage.removeItem(PA_STORAGE_KEY);
                const parsed = JSON.parse(raw);
                if (parsed && parsed.view) {
                    route = parsed;
                }
            }
        } catch (err) {}

        if (!route && window.location.search) {
            const params = new URLSearchParams(window.location.search);
            const paParam = params.get('pa');
            if (paParam) {
                route = resolveRouteToken(paParam);
            }
        }

        if (!route) {
            route = resolveRouteToken(window.location.pathname);
        }

        if (!route) return;

        if (route.view === 'gallery') {
            openSeriesModal(false);
        } else if (route.view === 'detail' && route.slug) {
            openArtwork(route.slug, route.media || 'artwork', true);
        }
    }

    // Başlat
    buildGallery();
    videoEl.volume = 1;
    updatePlayUI();
    updateVolumeUI();
    updateTimelineUI();
    applyInitialDeepLink();
})();
