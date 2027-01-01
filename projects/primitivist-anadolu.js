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
            urlSlug: 'ala-koylu',
            title: 'AlaKöylü',
            year: 2026,
            storyTitle: 'On the Trail of Journey and Migration',
            storyParagraphs: [
                "Ala Köylü is a character shaped by stories of migration stretching from Anatolia to Istanbul and the feeling of being caught between two worlds. The plain habits of rural life, along with both curiosity and estrangement toward the metropolis, form the foundation of the character's visual world.",
                "The ferry in the right corner is not merely a means of transport, but an element representing the state of transition created by leaving Anatolia and arriving in Istanbul. The zigzag lines between them make visible the rush of this journey, the noise of the city, and the turbulence in the mind. With an elongated, angular face, dark shadows, and halftone textures, the figure carries the traces of where he came from while turning into a rural portrait trying to adapt to a new city."
            ],
            cover: '/projects/Primitivist-Anadolu/AlaKöylü/ala-köylü-kapak.png',
            coverCanvas: 'standard',
            artwork: '/projects/Primitivist-Anadolu/AlaKöylü/ala-köylü.png',
            video: '/projects/Primitivist-Anadolu/AlaKöylü/ala-köylü-timelapse.mp4',
            timelapseSlug: 'ala-koylu-timelapse'
        },
        {
            slug: 'hatun',
            urlSlug: 'Hatun',
            title: 'Hatun',
            year: 2026,
            storyTitle: 'On the Trail of Soil and Patience',
            storyParagraphs: [
                "Hatun is a character shaped by the everyday life of rural Anatolia, the quiet bond formed with nature, and the traditional female figure. The plain texture of the steppe, the slow cycle of the seasons, and a life tied to the soil form the foundation of the character's visual world.",
                "The flowered field divided into geometric segments beneath her and the bent-trunked tree at her back are not merely depictions of nature, but elements representing resilience and rootedness against time. With a purple floral headscarf and simple pink and blue garments, the figure holds a resolute yet inward posture, reflecting the patient face of her geography. The sparse leaves on the tree's thin branches and the small fly circling nearby complete this plain, realistic village cycle."
            ],
            cover: '/projects/Primitivist-Anadolu/Hatun/hatun-kapak.png',
            coverCanvas: 'tall',
            artwork: '/projects/Primitivist-Anadolu/Hatun/hatun.png',
            video: '/projects/Primitivist-Anadolu/Hatun/hatun-timelapse.mp4',
            timelapseSlug: 'hatun-timelapse'
        },
        {
            slug: 'lazuri',
            urlSlug: 'Lazuri',
            title: 'Lazuri',
            year: 2026,
            storyTitle: 'On the Trail of Tea and Labor',
            storyParagraphs: [
                "Lazuri is a character shaped by the distinctive geography and everyday living culture of the Black Sea region. The green of the tea gardens, the humid mountain slopes, and agricultural life sustained across generations form the foundation of the character's visual world.",
                "The basket on the figure's back is not merely a farming tool, but an element representing the region's culture of production and daily labor. Cutting tea branches with shears in hand, transferring the gathered leaves into the basket, and taking part in this cycle turns the character into a natural extension of the surrounding landscape. The corn plant and tea leaves in the background complete the visual unity of this life.",
                "In Lazuri's world, there are small yet meaningful details rather than grand narratives. A tea leaf being snipped, a basket carried on the back, the abundance offered by the soil, and the everyday relationship between human and nature remind us that the Black Sea is not merely scenery, but carries its own distinct culture of labor and living."
            ],
            cover: '/projects/Primitivist-Anadolu/Lazuri/lazuri-kapak.png',
            coverCanvas: 'tall',
            artwork: '/projects/Primitivist-Anadolu/Lazuri/lazuri.png',
            video: '/projects/Primitivist-Anadolu/Lazuri/lazuri-timelapse.mp4',
            timelapseSlug: 'lazuri-timelapse'
        },
        {
            slug: 'munzur',
            urlSlug: 'Munzur',
            title: 'Munzur',
            year: 2026,
            storyTitle: 'On the Trail of Water and Freedom',
            storyParagraphs: [
                "Munzur is a character shaped by the steep mountains, fierce rivers, and ancient nature narratives of Eastern Anatolia. The harsh climate of the geography, the energy of surging waters, and a free spirit formed in close contact with nature form the foundation of the character's visual world.",
                "The blue wings spilling from the figure's back and the motion lines around them are not merely fantastical elements, but symbols of the river's unstoppable flow and nature's freedom. With a textured beard, diagonal posture, and wide gaze, the figure carries both the exuberance and harshness of the land at once. The green shirt and sharply contoured red lips complete the visual unity of this dynamic composition."
            ],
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

    // --- ANATOLIAN SERIES BAŞLIK HARF DALGALANMASI (EN FAZLA ~6.5px YUKARI) ---
    const seriesHeadingEl = document.getElementById('pa-series-heading');
    if (seriesHeadingEl && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const waveChars = Array.from(seriesHeadingEl.querySelectorAll('.pa-wave-char:not(.pa-wave-space)'));
        const MAX_LIFT = 6.5;
        const WAVE_SIGMA = 62;

        seriesHeadingEl.addEventListener('mousemove', function (e) {
            const mx = e.clientX;
            for (let i = 0; i < waveChars.length; i++) {
                const el = waveChars[i];
                const r = el.getBoundingClientRect();
                const cx = r.left + r.width / 2;
                const d = mx - cx;
                const lift = MAX_LIFT * Math.exp(-(d * d) / (2 * WAVE_SIGMA * WAVE_SIGMA));
                el.style.setProperty('--pa-wave-y', (-lift).toFixed(2) + 'px');
            }
        }, { passive: true });

        seriesHeadingEl.addEventListener('mouseleave', function () {
            for (let i = 0; i < waveChars.length; i++) {
                waveChars[i].style.setProperty('--pa-wave-y', '0px');
            }
        });
    }

    const modalTopbar = modalEl.querySelector('.pa-modal-topbar');
    const modalFooter = modalEl.querySelector('.pa-modal-footer');
    if (modalFooter) modalFooter.hidden = true;
    const backBtn = document.getElementById('pa-back-btn');
    const closeBtn = document.getElementById('pa-close-btn');
    const metaEl = document.getElementById('pa-topbar-meta');
    const galleryView = document.getElementById('pa-gallery-view');
    const galleryGrid = document.getElementById('pa-gallery-grid');
    const searchBox = document.getElementById('pa-search-box');
    const searchToggleBtn = document.getElementById('pa-search-toggle');
    const searchInput = document.getElementById('pa-search-input');
    const yearFilterEl = document.getElementById('pa-year-filter');
    const yearTriggerBtn = document.getElementById('pa-year-trigger');
    const yearLabelEl = document.getElementById('pa-year-label');
    const yearMenuEl = document.getElementById('pa-year-menu');
    const emptyStateEl = document.getElementById('pa-empty-state');
    const detailYearEl = document.getElementById('pa-detail-year');
    const detailView = document.getElementById('pa-detail-view');
    const slideTrack = document.getElementById('pa-slide-track');
    const artworkSlide = modalEl.querySelector('.pa-slide-artwork');
    const artworkFrame = document.getElementById('pa-artwork-frame');
    const artworkImg = document.getElementById('pa-artwork-img');
    const artworkSpinner = document.getElementById('pa-artwork-spinner');
    const zoomControlsEl = modalEl.querySelector('.pa-zoom-controls');
    const zoomOutBtn = document.getElementById('pa-zoom-out');
    const zoomResetBtn = document.getElementById('pa-zoom-reset');
    const zoomInBtn = document.getElementById('pa-zoom-in');
    const arrowPrev = document.getElementById('pa-arrow-prev');
    const arrowNext = document.getElementById('pa-arrow-next');

    // Eser görseli + sağ yan metin sütunu + rüzgâr geçiş ghost katmanı ve yukarı/aşağı düğmeleri
    let storyCol = document.getElementById('pa-artwork-story');
    if (artworkSlide && artworkFrame && !storyCol) {
        const artworkCol = document.createElement('div');
        artworkCol.className = 'pa-artwork-col';
        artworkSlide.insertBefore(artworkCol, artworkFrame);
        artworkCol.appendChild(artworkFrame);
        if (zoomControlsEl) {
            artworkCol.appendChild(zoomControlsEl);
        }
        storyCol = document.createElement('aside');
        storyCol.id = 'pa-artwork-story';
        storyCol.className = 'pa-story-col';
        storyCol.setAttribute('aria-live', 'polite');
        artworkSlide.appendChild(storyCol);
    }

    let artworkGhost = document.getElementById('pa-artwork-ghost');
    if (artworkFrame && !artworkGhost) {
        artworkGhost = document.createElement('img');
        artworkGhost.id = 'pa-artwork-ghost';
        artworkGhost.className = 'pa-artwork-ghost';
        artworkGhost.setAttribute('aria-hidden', 'true');
        artworkGhost.setAttribute('draggable', 'false');
        artworkGhost.hidden = true;
        artworkFrame.appendChild(artworkGhost);
    }

    let workPrevBtn = document.getElementById('pa-work-prev');
    let workNextBtn = document.getElementById('pa-work-next');
    if (detailView && !workPrevBtn && !workNextBtn) {
        workPrevBtn = document.createElement('button');
        workPrevBtn.type = 'button';
        workPrevBtn.id = 'pa-work-prev';
        workPrevBtn.className = 'pa-work-nav-btn pa-work-nav-prev';
        workPrevBtn.innerHTML = '&#8593;';
        workPrevBtn.setAttribute('aria-label', 'Önceki eser');

        workNextBtn = document.createElement('button');
        workNextBtn.type = 'button';
        workNextBtn.id = 'pa-work-next';
        workNextBtn.className = 'pa-work-nav-btn pa-work-nav-next';
        workNextBtn.innerHTML = '&#8595;';
        workNextBtn.setAttribute('aria-label', 'Sonraki eser');

        detailView.appendChild(workPrevBtn);
        detailView.appendChild(workNextBtn);
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let windTimer = null;
    let windLockedUntil = 0;

    function clearWindTransition() {
        if (windTimer) {
            clearTimeout(windTimer);
            windTimer = null;
        }
        if (artworkGhost) {
            artworkGhost.classList.remove('is-gliding-next', 'is-gliding-prev');
            artworkGhost.hidden = true;
        }
        if (artworkImg) {
            artworkImg.classList.remove('is-entering-wind');
        }
    }

    function renderArtworkStory(item) {
        if (!storyCol || !item) return;
        storyCol.innerHTML = '';

        const titleEl = document.createElement('h3');
        titleEl.className = 'pa-story-title pa-story-block';
        titleEl.style.setProperty('--pa-story-delay', '0s');
        titleEl.textContent = item.storyTitle || item.title;
        storyCol.appendChild(titleEl);

        const paragraphs = Array.isArray(item.storyParagraphs) ? item.storyParagraphs : [];
        paragraphs.forEach(function (text, idx) {
            const p = document.createElement('p');
            p.className = 'pa-story-para pa-story-block';
            p.style.setProperty('--pa-story-delay', ((idx + 1) * 0.16).toFixed(2) + 's');
            p.textContent = text;
            storyCol.appendChild(p);
        });
    }

    function triggerStoryReveal() {
        if (storyCol) {
            storyCol.hidden = false;
            storyCol.scrollTop = 0;
            storyCol.classList.remove('is-revealing');
            void storyCol.offsetWidth;
            storyCol.classList.add('is-revealing');
        }
        if (modalFooter) {
            modalFooter.hidden = false;
            modalFooter.classList.remove('is-revealing');
            void modalFooter.offsetWidth;
            modalFooter.classList.add('is-revealing');
        }
    }

    function hideStoryForVideo() {
        if (storyCol) {
            storyCol.classList.remove('is-revealing');
            storyCol.hidden = true;
        }
        if (modalFooter) {
            modalFooter.classList.remove('is-revealing');
            modalFooter.hidden = true;
        }
    }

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
        isSeeking: false,
        searchOpen: false,
        searchQuery: '',
        selectedYear: 'ALL',
        yearMenuOpen: false
    };

    function normalizeSearchText(str) {
        return String(str || '')
            .replace(/İ/g, 'i')
            .replace(/I/g, 'i')
            .replace(/ı/g, 'i')
            .replace(/[Öö]/g, 'o')
            .replace(/[Üü]/g, 'u')
            .replace(/[Şş]/g, 's')
            .replace(/[Çç]/g, 'c')
            .replace(/[Ğğ]/g, 'g')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
    }

    const MIN_ZOOM = 1;
    const MAX_ZOOM = 3.5;
    const STEP_ZOOM = 0.5;
    const TOGGLE_ZOOM = 2.2;

    const zoom = {
        scale: 1,
        tx: 0,
        ty: 0,
        pointers: new Map(),
        isDragging: false,
        dragMoved: false,
        dragStartX: 0,
        dragStartY: 0,
        dragOriginTx: 0,
        dragOriginTy: 0,
        startedOnImg: false,
        pinchStartDist: 0,
        pinchStartScale: 1,
        pinchLastMidX: 0,
        pinchLastMidY: 0,
        lastTapTime: 0,
        lastTapX: 0,
        lastTapY: 0,
        suppressCloseUntil: 0
    };

    function clampZoomPan(tx, ty, scale) {
        if (!artworkFrame || !artworkImg || scale <= MIN_ZOOM + 0.001) {
            return { tx: 0, ty: 0 };
        }
        const baseW = artworkImg.offsetWidth || 0;
        const baseH = artworkImg.offsetHeight || 0;
        const frameW = artworkFrame.clientWidth || 0;
        const frameH = artworkFrame.clientHeight || 0;
        const maxX = Math.max(0, (baseW * scale - frameW) / 2);
        const maxY = Math.max(0, (baseH * scale - frameH) / 2);
        return {
            tx: Math.min(maxX, Math.max(-maxX, tx)),
            ty: Math.min(maxY, Math.max(-maxY, ty))
        };
    }

    function updateZoomUI() {
        const isZoomed = zoom.scale > MIN_ZOOM + 0.01;
        if (artworkFrame) {
            artworkFrame.classList.toggle('is-zoomed', isZoomed);
            artworkFrame.classList.toggle('is-dragging', zoom.isDragging);
        }
        if (zoomResetBtn) {
            zoomResetBtn.textContent = zoom.scale.toFixed(1) + '×';
            zoomResetBtn.classList.toggle('is-active', isZoomed);
        }
        if (zoomOutBtn) {
            zoomOutBtn.disabled = zoom.scale <= MIN_ZOOM + 0.01;
        }
        if (zoomInBtn) {
            zoomInBtn.disabled = zoom.scale >= MAX_ZOOM - 0.01;
        }
        if (!isZoomed) {
            document.body.classList.remove('pa-zoom-hover');
        }
    }

    function renderZoom(instant) {
        if (!artworkImg) return;
        if (instant) {
            artworkImg.classList.add('is-interacting');
        } else {
            artworkImg.classList.remove('is-interacting');
        }
        artworkImg.style.transform = `translate3d(${zoom.tx.toFixed(2)}px, ${zoom.ty.toFixed(2)}px, 0) scale(${zoom.scale.toFixed(4)})`;
        updateZoomUI();
    }

    function setZoom(nextScale, focalClientX, focalClientY, instant) {
        const clampedScale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextScale));
        if (clampedScale <= MIN_ZOOM + 0.01) {
            zoom.scale = MIN_ZOOM;
            zoom.tx = 0;
            zoom.ty = 0;
            renderZoom(instant);
            return;
        }

        let nextTx = zoom.tx;
        let nextTy = zoom.ty;

        if (artworkFrame && typeof focalClientX === 'number' && typeof focalClientY === 'number') {
            const rect = artworkFrame.getBoundingClientRect();
            const px = focalClientX - (rect.left + rect.width / 2);
            const py = focalClientY - (rect.top + rect.height / 2);
            const imgX = (px - zoom.tx) / zoom.scale;
            const imgY = (py - zoom.ty) / zoom.scale;
            nextTx = px - imgX * clampedScale;
            nextTy = py - imgY * clampedScale;
        } else {
            const ratio = clampedScale / zoom.scale;
            nextTx = zoom.tx * ratio;
            nextTy = zoom.ty * ratio;
        }

        const clamped = clampZoomPan(nextTx, nextTy, clampedScale);
        zoom.scale = clampedScale;
        zoom.tx = clamped.tx;
        zoom.ty = clamped.ty;
        renderZoom(instant);
    }

    function resetZoom(instant) {
        zoom.scale = MIN_ZOOM;
        zoom.tx = 0;
        zoom.ty = 0;
        zoom.isDragging = false;
        zoom.dragMoved = false;
        zoom.pointers.clear();
        document.body.classList.remove('pa-zoom-hover');
        renderZoom(instant);
    }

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

    let galleryBuilt = false;
    let galleryCardPairs = [];

    // Kapak kartlarını DOM'a yerleştir (Logo/ listelenmez; modal ilk açıldığında yüklenir)
    function ensureGalleryBuilt() {
        if (galleryBuilt) return;
        galleryBuilt = true;
        buildYearFilterOptions();
        buildGallery();
    }

    // Benzersiz yılları (2026+) artan sırayla dinamik oluştur
    function buildYearFilterOptions() {
        if (!yearMenuEl) return;
        const uniqueYears = Array.from(new Set(
            PA_ARTWORKS
                .map(function (a) { return Number(a.year); })
                .filter(function (y) { return isFinite(y) && y >= 2026; })
        )).sort(function (a, b) { return a - b; });

        const options = ['ALL'].concat(uniqueYears.map(String));
        yearMenuEl.innerHTML = '';

        options.forEach(function (val) {
            const optBtn = document.createElement('button');
            optBtn.type = 'button';
            optBtn.className = 'pa-year-option' + (val === state.selectedYear ? ' is-selected' : '');
            optBtn.setAttribute('role', 'option');
            optBtn.setAttribute('data-year', val);
            optBtn.setAttribute('aria-selected', val === state.selectedYear ? 'true' : 'false');
            optBtn.textContent = val;
            optBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                setSelectedYear(val);
                closeYearMenu();
            });
            yearMenuEl.appendChild(optBtn);
        });
    }

    function openYearMenu() {
        if (!yearFilterEl || !yearMenuEl || !yearTriggerBtn) return;
        state.yearMenuOpen = true;
        yearFilterEl.classList.add('is-open');
        yearMenuEl.hidden = false;
        yearTriggerBtn.setAttribute('aria-expanded', 'true');
    }

    function closeYearMenu() {
        if (!yearFilterEl || !yearMenuEl || !yearTriggerBtn) return;
        state.yearMenuOpen = false;
        yearFilterEl.classList.remove('is-open');
        yearMenuEl.hidden = true;
        yearTriggerBtn.setAttribute('aria-expanded', 'false');
    }

    function setSelectedYear(val) {
        state.selectedYear = val || 'ALL';
        if (yearLabelEl) yearLabelEl.textContent = state.selectedYear;
        if (yearFilterEl) {
            yearFilterEl.classList.toggle('has-selection', state.selectedYear !== 'ALL');
        }
        if (yearMenuEl) {
            const opts = yearMenuEl.querySelectorAll('.pa-year-option');
            for (let i = 0; i < opts.length; i++) {
                const isSel = opts[i].getAttribute('data-year') === state.selectedYear;
                opts[i].classList.toggle('is-selected', isSel);
                opts[i].setAttribute('aria-selected', isSel ? 'true' : 'false');
            }
        }
        applyGalleryFilters();
    }

    function openSearch() {
        if (!searchBox || !searchInput || !searchToggleBtn) return;
        closeYearMenu();
        state.searchOpen = true;
        searchBox.classList.add('is-open');
        searchToggleBtn.setAttribute('aria-expanded', 'true');
        searchInput.tabIndex = 0;
        requestAnimationFrame(function () {
            searchInput.focus();
        });
    }

    function closeSearch(clearText) {
        if (!searchBox || !searchInput || !searchToggleBtn) return;
        state.searchOpen = false;
        searchBox.classList.remove('is-open');
        searchToggleBtn.setAttribute('aria-expanded', 'false');
        searchInput.tabIndex = -1;
        searchInput.blur();
        if (clearText) {
            searchInput.value = '';
            state.searchQuery = '';
            applyGalleryFilters();
        }
    }

    function applyGalleryFilters() {
        if (!galleryGrid) return;
        const normQuery = normalizeSearchText(state.searchQuery);
        const yearFilter = state.selectedYear;
        const isFiltering = Boolean(normQuery || yearFilter !== 'ALL');
        let matchCount = 0;

        for (let i = 0; i < galleryCardPairs.length; i++) {
            const pair = galleryCardPairs[i];
            const item = pair.item;
            const yearOk = yearFilter === 'ALL' || String(item.year || '') === yearFilter;
            const textOk = !normQuery || pair.haystack.indexOf(normQuery) !== -1;
            const visible = yearOk && textOk;
            pair.el.classList.toggle('is-filtered-out', !visible);
            if (visible) matchCount++;
        }

        galleryGrid.classList.toggle('is-filtered', isFiltering && matchCount < PA_ARTWORKS.length);
        if (emptyStateEl) {
            emptyStateEl.hidden = matchCount > 0;
        }
    }

    function buildGallery() {
        galleryGrid.innerHTML = '';
        galleryCardPairs = [];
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

            const haystack = normalizeSearchText([
                item.title,
                item.slug,
                item.year,
                item.storyTitle,
                Array.isArray(item.storyParagraphs) ? item.storyParagraphs.join(' ') : ''
            ].join(' '));
            galleryCardPairs.push({ item: item, el: btn, haystack: haystack });
        });
        applyGalleryFilters();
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

        if (workPrevBtn && workNextBtn) {
            const curIdx = PA_ARTWORKS.findIndex(function (a) { return a.slug === item.slug; });
            if (curIdx !== -1) {
                const prevItem = PA_ARTWORKS[(curIdx - 1 + PA_ARTWORKS.length) % PA_ARTWORKS.length];
                const nextItem = PA_ARTWORKS[(curIdx + 1) % PA_ARTWORKS.length];
                workPrevBtn.setAttribute('aria-label', 'Önceki eser: ' + prevItem.title);
                workPrevBtn.title = prevItem.title;
                workNextBtn.setAttribute('aria-label', 'Sonraki eser: ' + nextItem.title);
                workNextBtn.title = nextItem.title;
            }
        }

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

    // Ortak header-hidden mekanizması (index/about/contact ile birebir eşik ve sınıf)
    let isModalTopbarHidden = false;
    let modalTopbarRaf = false;

    function syncModalTopbarVisibility() {
        modalTopbarRaf = false;
        if (!modalTopbar) return;

        if (!state.open || state.view !== 'gallery' || !galleryView || galleryView.scrollTop <= 4) {
            if (isModalTopbarHidden) {
                modalTopbar.classList.remove('header-hidden');
                isModalTopbarHidden = false;
            }
            return;
        }

        const topbarH = modalTopbar.offsetHeight || 64;
        const thresholdY = topbarH + (isModalTopbarHidden ? 34 : 20);

        const cards = galleryView.querySelectorAll('.pa-cover-card');
        let overlapsContent = false;
        for (let i = 0; i < cards.length; i++) {
            const rect = cards[i].getBoundingClientRect();
            if (rect.height === 0) continue;
            if (rect.top < thresholdY && rect.bottom > 4) {
                overlapsContent = true;
                break;
            }
        }

        if (overlapsContent && !isModalTopbarHidden) {
            modalTopbar.classList.add('header-hidden');
            isModalTopbarHidden = true;
        } else if (!overlapsContent && isModalTopbarHidden) {
            modalTopbar.classList.remove('header-hidden');
            isModalTopbarHidden = false;
        }
    }

    if (galleryView) {
        galleryView.addEventListener('scroll', function () {
            if (!modalTopbarRaf) {
                modalTopbarRaf = true;
                requestAnimationFrame(syncModalTopbarVisibility);
            }
        }, { passive: true });
    }

    function openSeriesModal(skipUrlUpdate) {
        ensureGalleryBuilt();
        openModalShell();
        clearWindTransition();
        resetVideo(false);
        resetZoom(true);
        state.view = 'gallery';
        state.currentArtwork = null;
        state.media = 'artwork';

        galleryView.hidden = false;
        galleryView.scrollTop = 0;
        detailView.hidden = true;
        if (detailYearEl) {
            detailYearEl.hidden = true;
            detailYearEl.textContent = '';
        }
        closeYearMenu();
        slideTrack.classList.remove('is-timelapse');
        hideStoryForVideo();
        updateArrowsAndMeta();
        syncModalTopbarVisibility();
        applyGalleryFilters();
        triggerGalleryStagger();

        if (!skipUrlUpdate) {
            updateUrl(PA_SERIES_URL);
        }
    }

    function openArtwork(slug, initialMedia, instant, windDirection) {
        const normalizedSlug = String(slug || '').toLowerCase();
        const item = PA_ARTWORKS.find(function (a) {
            return a.slug.toLowerCase() === normalizedSlug || (a.urlSlug && a.urlSlug.toLowerCase() === normalizedSlug);
        });
        if (!item) {
            openSeriesModal(false);
            return;
        }

        const hasVideo = Boolean(item.video && item.timelapseSlug);
        const targetMedia = (initialMedia === 'timelapse' && hasVideo) ? 'timelapse' : 'artwork';
        const useWind = Boolean(windDirection && !reducedMotionQuery.matches && state.open && state.view === 'detail' && artworkGhost && artworkImg && artworkImg.getAttribute('src'));
        const prevSrc = useWind ? artworkImg.currentSrc || artworkImg.getAttribute('src') : '';

        openModalShell();
        clearWindTransition();
        resetVideo(true);
        resetZoom(true);

        state.view = 'detail';
        state.currentArtwork = item;
        state.media = targetMedia;

        galleryView.hidden = true;
        detailView.hidden = false;
        closeYearMenu();
        if (state.searchOpen) {
            closeSearch(true);
        }
        if (detailYearEl) {
            const yearStr = item.year ? String(item.year) : '';
            detailYearEl.textContent = yearStr;
            detailYearEl.hidden = !yearStr;
        }
        syncModalTopbarVisibility();

        // İki katmanlı rüzgâr süzülmesi: eski eser üstte süzülürken yeni eser arkadan netleşir
        if (useWind && prevSrc) {
            artworkGhost.src = prevSrc;
            artworkGhost.hidden = false;
            void artworkGhost.offsetWidth;
            artworkGhost.classList.add(windDirection > 0 ? 'is-gliding-next' : 'is-gliding-prev');

            artworkImg.classList.remove('is-entering-wind');
            void artworkImg.offsetWidth;
            artworkImg.classList.add('is-entering-wind');

            windLockedUntil = Date.now() + 880;
            windTimer = setTimeout(function () {
                clearWindTransition();
                renderZoom(true);
            }, 860);
        }

        // Asıl eser görselini yükle (kırpılmasız, orijinal oranında)
        const artworkUrl = safeUrl(item.artwork);
        if (artworkImg.getAttribute('data-loaded-src') !== artworkUrl) {
            artworkImg.classList.remove('is-loaded');
            artworkSpinner.hidden = !useWind ? false : true;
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

        if (instant || useWind) {
            slideTrack.classList.add('no-transition');
        }
        slideTrack.classList.toggle('is-timelapse', targetMedia === 'timelapse');
        if (instant || useWind) {
            void slideTrack.offsetWidth;
            slideTrack.classList.remove('no-transition');
        }

        if (targetMedia === 'timelapse' && hasVideo) {
            renderArtworkStory(item);
            hideStoryForVideo();
            ensureVideoLoaded(item);
        } else {
            renderArtworkStory(item);
            if (artworkSlide) artworkSlide.scrollTop = 0;
            triggerStoryReveal();
        }

        updateArrowsAndMeta();

        const targetUrl = (targetMedia === 'timelapse' && hasVideo)
            ? PA_SERIES_URL + '/' + item.timelapseSlug
            : PA_SERIES_URL + '/' + (item.urlSlug || item.slug);
        updateUrl(targetUrl);
    }

    function stepArtwork(direction) {
        if (!state.open || state.view !== 'detail' || !state.currentArtwork) return;
        if (Date.now() < windLockedUntil) return;
        const curIdx = PA_ARTWORKS.findIndex(function (a) { return a.slug === state.currentArtwork.slug; });
        if (curIdx === -1) return;
        const nextIdx = (curIdx + direction + PA_ARTWORKS.length) % PA_ARTWORKS.length;
        const nextItem = PA_ARTWORKS[nextIdx];
        openArtwork(nextItem.slug, 'artwork', false, direction);
    }

    function goToTimelapse() {
        const item = state.currentArtwork;
        if (!state.open || state.view !== 'detail' || !item || !item.video || !item.timelapseSlug) return;
        if (state.media === 'timelapse') return;

        state.media = 'timelapse';
        clearWindTransition();
        resetZoom(true);
        hideStoryForVideo();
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
        if (artworkSlide) artworkSlide.scrollTop = 0;
        triggerStoryReveal();
        updateArrowsAndMeta();
        updateUrl(PA_SERIES_URL + '/' + (item.urlSlug || item.slug));
    }

    function closeModal() {
        if (!state.open) return;
        clearWindTransition();
        resetVideo(false);
        resetZoom(true);
        closeYearMenu();
        closeSearch(true);
        if (detailYearEl) {
            detailYearEl.hidden = true;
            detailYearEl.textContent = '';
        }
        state.open = false;
        state.view = 'gallery';
        state.currentArtwork = null;
        state.media = 'artwork';

        modalEl.classList.remove('is-open');
        modalEl.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('pa-modal-open');
        document.body.classList.remove('pa-video-hover');
        hideStoryForVideo();
        syncModalTopbarVisibility();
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
        if (state.yearMenuOpen && !e.target.closest('#pa-year-filter')) {
            closeYearMenu();
        }
        if (Date.now() < zoom.suppressCloseUntil) return;
        if (e.target === modalEl) {
            closeModal();
            return;
        }
        if (
            e.target.closest('#pa-modal-body') &&
            !e.target.closest('.pa-cover-card, .pa-gallery-toolbar, .pa-artwork-img, .pa-zoom-controls, .pa-story-col, .pa-video-player, .pa-slide-arrow, .pa-work-nav-btn')
        ) {
            closeModal();
        }
    });

    // Arama ve dinamik yıl filtresi olayları
    if (searchToggleBtn && searchInput) {
        searchToggleBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (state.searchOpen) {
                closeSearch(true);
            } else {
                openSearch();
            }
        });

        searchInput.addEventListener('input', function () {
            state.searchQuery = searchInput.value;
            applyGalleryFilters();
        });
    }

    if (yearTriggerBtn) {
        yearTriggerBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (state.yearMenuOpen) {
                closeYearMenu();
            } else {
                openYearMenu();
            }
        });
    }

    if (workPrevBtn) {
        workPrevBtn.addEventListener('click', function () {
            stepArtwork(-1);
        });
    }

    if (workNextBtn) {
        workNextBtn.addEventListener('click', function () {
            stepArtwork(1);
        });
    }

    // 1x boyutundayken (zoom kapalı ve açıklama sütunu kaydırılmıyorken) tek seferlik dikey kaydırma / dokunmatik sürükleme
    function canScrollVerticallyInDir(el, deltaY) {
        if (!el || el.scrollHeight <= el.clientHeight + 2) return false;
        if (deltaY > 0) return el.scrollTop + el.clientHeight < el.scrollHeight - 2;
        if (deltaY < 0) return el.scrollTop > 2;
        return false;
    }

    if (detailView) {
        detailView.addEventListener('wheel', function (e) {
            if (!state.open || state.view !== 'detail' || state.media !== 'artwork') return;
            if (zoom.scale > MIN_ZOOM + 0.01) return;
            if (Math.abs(e.deltaY) < 24) return;
            // Sağ açıklama sütunu kendi içinde kaydırılıyorsa engelleme
            if (e.target.closest('.pa-story-col') && canScrollVerticallyInDir(storyCol, e.deltaY)) return;
            // Görsel üzerinde yukarı tekerlek hareketi 1x->zoom-in için ayrılır
            if (e.target.closest('#pa-artwork-frame') && e.deltaY < 0) return;

            e.preventDefault();
            stepArtwork(e.deltaY > 0 ? 1 : -1);
        }, { passive: false });

        let touchSwipeStartX = 0;
        let touchSwipeStartY = 0;
        let touchSwipeValid = false;

        detailView.addEventListener('touchstart', function (e) {
            if (!state.open || state.view !== 'detail' || state.media !== 'artwork') {
                touchSwipeValid = false;
                return;
            }
            if (e.touches.length !== 1 || zoom.scale > MIN_ZOOM + 0.01) {
                touchSwipeValid = false;
                return;
            }
            if (e.target.closest('.pa-zoom-controls, .pa-video-controls, .pa-work-nav-btn, .pa-slide-arrow')) {
                touchSwipeValid = false;
                return;
            }
            touchSwipeStartX = e.touches[0].clientX;
            touchSwipeStartY = e.touches[0].clientY;
            touchSwipeValid = true;
        }, { passive: true });

        detailView.addEventListener('touchend', function (e) {
            if (!touchSwipeValid || !e.changedTouches || !e.changedTouches.length) return;
            touchSwipeValid = false;
            if (zoom.scale > MIN_ZOOM + 0.01 || state.media !== 'artwork') return;

            const dx = e.changedTouches[0].clientX - touchSwipeStartX;
            const dy = e.changedTouches[0].clientY - touchSwipeStartY;
            if (Math.abs(dy) < 56 || Math.abs(dy) < Math.abs(dx) * 1.4) return;

            const dir = dy < 0 ? 1 : -1; // Yukarı sürükle -> sonraki eser, aşağı sürükle -> önceki eser
            if (e.target.closest('.pa-story-col') && canScrollVerticallyInDir(storyCol, dir)) return;
            if (artworkSlide && artworkSlide.scrollHeight > artworkSlide.clientHeight + 2 && !e.target.closest('#pa-artwork-frame')) {
                if (canScrollVerticallyInDir(artworkSlide, dir)) return;
            }
            stepArtwork(dir);
        }, { passive: true });
    }

    // --- ESER ZOOM & PAN KONTROLLERİ (1x - 3.5x) ---
    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            setZoom(zoom.scale + STEP_ZOOM, null, null, false);
        });
    }

    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            setZoom(zoom.scale - STEP_ZOOM, null, null, false);
        });
    }

    if (zoomResetBtn) {
        zoomResetBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            resetZoom(false);
        });
    }

    if (artworkFrame) {
        artworkFrame.addEventListener('mouseenter', function () {
            if (zoom.scale > MIN_ZOOM + 0.01) {
                document.body.classList.add('pa-zoom-hover');
            }
        });

        artworkFrame.addEventListener('mouseleave', function () {
            document.body.classList.remove('pa-zoom-hover');
        });

        // Fare tekerleği ile imleç odaklı akıcı yakınlaştırma (1x iken aşağı tekerlek sonraki esere geçebilir)
        artworkFrame.addEventListener('wheel', function (e) {
            if (!state.open || state.view !== 'detail' || state.media !== 'artwork') return;
            if (zoom.scale <= MIN_ZOOM + 0.01 && e.deltaY > 0) return;
            e.preventDefault();
            e.stopPropagation();
            const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
            setZoom(zoom.scale * factor, e.clientX, e.clientY, true);
            if (zoom.scale > MIN_ZOOM + 0.01) {
                document.body.classList.add('pa-zoom-hover');
            }
        }, { passive: false });

        // Tek parmak/fare sürükleme (pan), tıklama ile yakınlaştırma, çift dokunma & iki parmak pinch
        artworkFrame.addEventListener('pointerdown', function (e) {
            if (!state.open || state.view !== 'detail' || state.media !== 'artwork') return;
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            if (!e.target.closest('#pa-artwork-img') && zoom.scale <= MIN_ZOOM + 0.01) return;

            zoom.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType });
            if (artworkFrame.setPointerCapture) {
                try { artworkFrame.setPointerCapture(e.pointerId); } catch (err) {}
            }

            if (zoom.pointers.size === 2) {
                const pts = Array.from(zoom.pointers.values());
                zoom.isDragging = false;
                zoom.dragMoved = true;
                zoom.pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
                zoom.pinchStartScale = zoom.scale;
                zoom.pinchLastMidX = (pts[0].x + pts[1].x) / 2;
                zoom.pinchLastMidY = (pts[0].y + pts[1].y) / 2;
                zoom.suppressCloseUntil = Date.now() + 350;
            } else if (zoom.pointers.size === 1) {
                zoom.startedOnImg = Boolean(e.target.closest('#pa-artwork-img'));
                zoom.dragStartX = e.clientX;
                zoom.dragStartY = e.clientY;
                zoom.dragOriginTx = zoom.tx;
                zoom.dragOriginTy = zoom.ty;
                zoom.dragMoved = false;
                zoom.isDragging = zoom.scale > MIN_ZOOM + 0.01;
                updateZoomUI();
            }
        });

        artworkFrame.addEventListener('pointermove', function (e) {
            if (!zoom.pointers.has(e.pointerId)) return;
            zoom.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType });

            if (zoom.pointers.size === 2) {
                const pts = Array.from(zoom.pointers.values());
                const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
                const midX = (pts[0].x + pts[1].x) / 2;
                const midY = (pts[0].y + pts[1].y) / 2;

                const targetScale = zoom.pinchStartScale * (dist / zoom.pinchStartDist);
                zoom.tx += midX - zoom.pinchLastMidX;
                zoom.ty += midY - zoom.pinchLastMidY;
                zoom.pinchLastMidX = midX;
                zoom.pinchLastMidY = midY;
                zoom.suppressCloseUntil = Date.now() + 350;
                setZoom(targetScale, midX, midY, true);
                return;
            }

            if (zoom.pointers.size === 1 && zoom.scale > MIN_ZOOM + 0.01) {
                const dx = e.clientX - zoom.dragStartX;
                const dy = e.clientY - zoom.dragStartY;
                if (Math.hypot(dx, dy) >= 6) {
                    zoom.dragMoved = true;
                    zoom.isDragging = true;
                    zoom.suppressCloseUntil = Date.now() + 300;
                }
                if (zoom.isDragging) {
                    const clamped = clampZoomPan(zoom.dragOriginTx + dx, zoom.dragOriginTy + dy, zoom.scale);
                    zoom.tx = clamped.tx;
                    zoom.ty = clamped.ty;
                    renderZoom(true);
                }
            }
        });

        function handlePointerEnd(e) {
            const hadPointer = zoom.pointers.has(e.pointerId);
            const wasSingle = zoom.pointers.size === 1;
            const wasMoved = zoom.dragMoved;
            zoom.pointers.delete(e.pointerId);

            if (artworkFrame.releasePointerCapture) {
                try { artworkFrame.releasePointerCapture(e.pointerId); } catch (err) {}
            }

            if (zoom.pointers.size === 1) {
                const remaining = Array.from(zoom.pointers.values())[0];
                zoom.dragStartX = remaining.x;
                zoom.dragStartY = remaining.y;
                zoom.dragOriginTx = zoom.tx;
                zoom.dragOriginTy = zoom.ty;
                zoom.isDragging = zoom.scale > MIN_ZOOM + 0.01;
                zoom.dragMoved = true;
                updateZoomUI();
                return;
            }

            if (zoom.pointers.size === 0) {
                zoom.isDragging = false;
                updateZoomUI();
            }

            if (!hadPointer || !wasSingle || wasMoved) return;
            if (!zoom.startedOnImg) return;

            if (e.pointerType === 'mouse') {
                // Masaüstü: görsele tıklayarak 1x <-> 2.2x geçişi
                zoom.suppressCloseUntil = Date.now() + 250;
                if (zoom.scale > MIN_ZOOM + 0.01) {
                    resetZoom(false);
                } else {
                    setZoom(TOGGLE_ZOOM, e.clientX, e.clientY, false);
                    document.body.classList.add('pa-zoom-hover');
                }
            } else if (e.pointerType === 'touch') {
                // Mobil: çift dokunma ile 1x <-> 2.2x geçişi
                const now = Date.now();
                const distTap = Math.hypot(e.clientX - zoom.lastTapX, e.clientY - zoom.lastTapY);
                if (now - zoom.lastTapTime < 300 && distTap < 30) {
                    zoom.lastTapTime = 0;
                    zoom.suppressCloseUntil = now + 300;
                    if (zoom.scale > MIN_ZOOM + 0.01) {
                        resetZoom(false);
                    } else {
                        setZoom(TOGGLE_ZOOM, e.clientX, e.clientY, false);
                    }
                } else {
                    zoom.lastTapTime = now;
                    zoom.lastTapX = e.clientX;
                    zoom.lastTapY = e.clientY;
                }
            }
        }

        artworkFrame.addEventListener('pointerup', handlePointerEnd);
        artworkFrame.addEventListener('pointercancel', handlePointerEnd);
    }

    window.addEventListener('resize', function () {
        if (state.open && state.view === 'detail' && zoom.scale > MIN_ZOOM + 0.01) {
            const clamped = clampZoomPan(zoom.tx, zoom.ty, zoom.scale);
            zoom.tx = clamped.tx;
            zoom.ty = clamped.ty;
            renderZoom(true);
        }
    });

    arrowNext.addEventListener('click', goToTimelapse);
    arrowPrev.addEventListener('click', goToArtwork);

    window.addEventListener('keydown', function (e) {
        if (!state.open) return;
        const typingInSearch = document.activeElement && document.activeElement === searchInput;

        if (e.key === 'Escape') {
            e.preventDefault();
            if (state.yearMenuOpen) {
                closeYearMenu();
                return;
            }
            if (state.view === 'gallery' && state.searchOpen) {
                closeSearch(true);
                return;
            }
            closeModal();
            return;
        }

        if (typingInSearch) return;

        if (state.view === 'detail' && e.key === 'ArrowUp') {
            e.preventDefault();
            stepArtwork(-1);
        } else if (state.view === 'detail' && e.key === 'ArrowDown') {
            e.preventDefault();
            stepArtwork(1);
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
        const shortSlug = clean.replace(/^projects\/Primitivist-Anadolu\//i, '').toLowerCase();
        for (let i = 0; i < PA_ARTWORKS.length; i++) {
            const item = PA_ARTWORKS[i];
            if (shortSlug === item.slug.toLowerCase() || (item.urlSlug && shortSlug === item.urlSlug.toLowerCase())) {
                return { view: 'detail', slug: item.slug, media: 'artwork' };
            }
            if (item.timelapseSlug && shortSlug === item.timelapseSlug.toLowerCase()) {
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

    // Başlat (kapaklar modal açılınca yüklenir -> ilk sayfa yükünde 11 MB gereksiz indirme önlenir)
    videoEl.volume = 1;
    updatePlayUI();
    updateVolumeUI();
    updateTimelineUI();
    updateZoomUI();
    applyInitialDeepLink();
})();
