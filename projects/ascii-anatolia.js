/* ==========================================================================
   ASCII ANATOLIA — VERİ DİZİSİ, ASCII ÇÖZÜLME ANİMASYONU,
   3D PERSPEKTİF KART DESTESİ, TEMİZ URL & #cc0000 VİDEO OYNATICI
   ========================================================================== */
(function () {
    'use strict';

    const AA_PROJECTS_URL = '/projects';
    const AA_SERIES_URL = '/projects/AsciiAnatolia';
    const AA_STORAGE_KEY = 'mbk_aa_deep_link';

    /* Tüm eserler tek düzenli dizide (yalnızca -Kapak ve -Video dosyaları) */
    const AA_ARTWORKS = [
        {
            slug: 'ortakoy-mosque',
            name: 'Ortakoy Mosque',
            title: 'Neo-Baroque Architecture // Ortakoy Mosque',
            searchAliases: 'Ortaköy Camii Istanbul',
            year: '2026',
            cover: '/projects/AsciiAnatolia/Ortaköy Camii/Ortakoy-Camii-Kapak.jpeg',
            video: '/projects/AsciiAnatolia/Ortaköy Camii/Ortakoy-Video.mp4',
            youtubeUrl: 'https://youtu.be/5u-BsD1LOtU'
        },
        {
            slug: 'izmir-clock-tower',
            name: 'Izmir Clock Tower',
            title: 'Neo-Classic, Eclectic Architecture // Izmir Clock Tower',
            searchAliases: 'İzmir Saat Kulesi Konak',
            year: '2026',
            cover: '/projects/AsciiAnatolia/İzmir Saat Kulesi/Izmir-Saat-Kulesi-Kapak.jpeg',
            video: '/projects/AsciiAnatolia/İzmir Saat Kulesi/Izmir-Saat-Kulesi-Video.mp4',
            youtubeUrl: 'https://youtu.be/G7AqpbBy6sc'
        },
        {
            slug: 'fountain-of-ahmed-iii',
            name: 'Fountain of Ahmed III',
            title: 'Tulip Period Architecture // Fountain of Ahmed III',
            searchAliases: '3. Ahmet Çeşmesi III Ahmet Cesmesi',
            year: '2026',
            cover: '/projects/AsciiAnatolia/3. Ahmet Çeşmesi/III-Ahmet-Cesmesi-Kapak.png',
            video: '/projects/AsciiAnatolia/3. Ahmet Çeşmesi/III-Ahmet-Cesmesi-Video.mp4',
            youtubeUrl: 'https://youtu.be/8-JGOvfRXVE'
        },
        {
            slug: 'bulgarian-st-stephen-church',
            name: 'Bulgarian St. Stephen Church',
            title: 'Neo-Byzantine Architecture // Bulgarian St. Stephen Church',
            searchAliases: 'Demir Kilise Sveti Stefan',
            year: '2026',
            cover: '/projects/AsciiAnatolia/Demir Kilise/Demir-Kilise-Kapak.png',
            video: '/projects/AsciiAnatolia/Demir Kilise/Demir-Kilise-Video.mp4',
            youtubeUrl: 'https://youtu.be/FUeielz3m7c'
        },
        {
            slug: 'st-anthony-of-padua',
            name: 'The Church of St. Anthony of Padua',
            title: 'Venetian Neo-Gothic Architecture // The Church of St. Anthony of Padua',
            searchAliases: 'Aziz Antuan Kilisesi St Antuan',
            year: '2026',
            cover: '/projects/AsciiAnatolia/Aziz Antuan Kilisesi/Aziz-Antuan-Kapak.png',
            video: '/projects/AsciiAnatolia/Aziz Antuan Kilisesi/Aziz-Antuan-Video.mp4',
            youtubeUrl: 'https://youtu.be/MuYgT_mqvdA'
        }
    ];

    const SVG_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>';
    const SVG_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
    const SVG_VOL_HIGH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    const SVG_VOL_LOW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>';
    const SVG_VOL_MUTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';

    const triggerEl = document.getElementById('aa-showcase-trigger');
    const showcaseDescEl = document.getElementById('aa-showcase-desc');
    const modalEl = document.getElementById('aa-modal');
    if (!triggerEl || !modalEl) return;

    const closeBtn = document.getElementById('aa-close-btn');
    const counterCurEl = document.getElementById('aa-counter-cur');
    const counterTotalEl = document.getElementById('aa-counter-total');
    const workYearEl = document.getElementById('aa-work-year');
    const workIndexEl = document.getElementById('aa-work-index');
    const workLinkEl = document.getElementById('aa-work-link');
    const workTitleEl = document.getElementById('aa-work-title');
    const prevBtn = document.getElementById('aa-nav-prev');
    const nextBtn = document.getElementById('aa-nav-next');
    const modeToggleBtn = document.getElementById('aa-mode-toggle');
    const stackStageEl = document.getElementById('aa-stack-stage');
    const searchBoxEl = document.getElementById('aa-search-box');
    const searchToggleBtn = document.getElementById('aa-search-toggle');
    const searchInputEl = document.getElementById('aa-search-input');
    const searchCounterEl = document.getElementById('aa-search-counter');
    const searchEmptyEl = document.getElementById('aa-search-empty');

    // Kart içi özel video oynatıcı elemanları
    const videoLayer = document.getElementById('aa-video-layer');
    const videoWrap = document.getElementById('aa-video-wrap');
    const videoEl = document.getElementById('aa-video-el');
    const centerPlayBtn = document.getElementById('aa-video-center-play');
    const playPauseBtn = document.getElementById('aa-play-pause');
    const coverReturnBtn = document.getElementById('aa-cover-return');
    const timelineEl = document.getElementById('aa-timeline');
    const bufferedEl = document.getElementById('aa-timeline-buffered');
    const progressEl = document.getElementById('aa-timeline-progress');
    const thumbEl = document.getElementById('aa-timeline-thumb');
    const timeDisplayEl = document.getElementById('aa-time-display');
    const muteBtn = document.getElementById('aa-mute-btn');
    const volumeSlider = document.getElementById('aa-volume-slider');

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const decodeRafMap = new WeakMap();

    const state = {
        open: false,
        activeIndex: 0,
        isVideoMode: false,
        loadedVideoSrc: null,
        lastVolume: 1,
        isSeeking: false,
        cardsBuilt: false,
        cardEls: [],
        lastNavAt: 0,
        searchOpen: false,
        searchQuery: '',
        matchedIndices: AA_ARTWORKS.map(function (_, i) { return i; })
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

    const AA_SEARCH_HAYSTACKS = AA_ARTWORKS.map(function (item) {
        return normalizeSearchText([item.title, item.name, item.year, item.searchAliases].join(' '));
    });

    function safeUrl(path) {
        return path ? encodeURI(path) : '';
    }

    function escapeHtml(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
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

    /* ==========================================================================
       YUMUŞAK ASCII ÇÖZÜLME ANİMASYONU (requestAnimationFrame + ease-out)
       "=" ve "//" karakterlerinden soldan sağa çözülür; satır yüksekliği zıplamaz.
       ========================================================================== */
    function cancelAsciiDecode(el) {
        if (!el) return;
        const id = decodeRafMap.get(el);
        if (id) {
            cancelAnimationFrame(id);
            decodeRafMap.delete(el);
        }
    }

    function asciiGlyphPair(index, phase) {
        // "=" ve "//" desenini yumuşak ritimle oluşturur
        const pattern = ['=', '=', '/', '/', '='];
        return pattern[(index + phase) % pattern.length];
    }

    function animateAsciiDecode(el, targetText, durationMs) {
        if (!el) return;
        cancelAsciiDecode(el);

        const text = String(targetText || '');
        const duration = typeof durationMs === 'number' ? durationMs : 960;

        if (reducedMotionQuery.matches) {
            el.textContent = text;
            return;
        }

        // Satır yüksekliğini kilitleyen görünmez ölçüm katmanı + canlı katman
        el.innerHTML = '';
        const wrap = document.createElement('span');
        wrap.className = 'aa-decode-wrap';

        const sizer = document.createElement('span');
        sizer.className = 'aa-decode-sizer';
        sizer.setAttribute('aria-hidden', 'true');
        sizer.textContent = text;

        const live = document.createElement('span');
        live.className = 'aa-decode-live';
        live.setAttribute('aria-hidden', 'true');

        wrap.appendChild(sizer);
        wrap.appendChild(live);
        el.appendChild(wrap);
        el.setAttribute('aria-label', text);

        const totalLen = text.length;
        const frontierWidth = Math.max(4, Math.min(18, Math.round(totalLen * 0.14)));
        const startTime = performance.now();

        function renderFrame(now) {
            const rawProgress = Math.min(1, Math.max(0, (now - startTime) / duration));
            // Ease-out cubic (cubic-bezier benzeri yumuşak yavaşlama)
            const eased = 1 - Math.pow(1 - rawProgress, 3);
            const resolvedCount = Math.floor(eased * totalLen);
            const phase = Math.floor((now - startTime) / 62);

            if (rawProgress >= 1) {
                el.textContent = text;
                decodeRafMap.delete(el);
                return;
            }

            const frontierEnd = Math.min(totalLen, resolvedCount + frontierWidth);
            let settledPart = '';
            let frontierPart = '';
            let pendingPart = '';

            for (let i = 0; i < totalLen; i++) {
                const ch = text[i];
                if (i < resolvedCount) {
                    settledPart += ch;
                } else if (i < frontierEnd) {
                    frontierPart += (ch === ' ' || ch === '\n') ? ch : asciiGlyphPair(i, phase);
                } else {
                    pendingPart += (ch === ' ' || ch === '\n') ? ch : asciiGlyphPair(i, 0);
                }
            }

            let html = escapeHtml(settledPart);
            if (frontierPart) {
                html += '<span class="aa-glyph-red">' + escapeHtml(frontierPart) + '</span>';
            }
            if (pendingPart) {
                html += '<span class="aa-glyph-dim">' + escapeHtml(pendingPart) + '</span>';
            }
            live.innerHTML = html;

            const nextId = requestAnimationFrame(renderFrame);
            decodeRafMap.set(el, nextId);
        }

        const firstId = requestAnimationFrame(renderFrame);
        decodeRafMap.set(el, firstId);
    }

    // /projects satırındaki açıklama metnini görünür olduğunda yumuşakça çöz
    if (showcaseDescEl) {
        const descText = showcaseDescEl.textContent.trim();
        let descAnimated = false;

        function runDescReveal() {
            if (descAnimated) return;
            descAnimated = true;
            animateAsciiDecode(showcaseDescEl, descText, 1020);
        }

        if (reducedMotionQuery.matches) {
            descAnimated = true;
        } else if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(function (entries) {
                for (let i = 0; i < entries.length; i++) {
                    if (entries[i].isIntersecting) {
                        runDescReveal();
                        io.disconnect();
                        break;
                    }
                }
            }, { threshold: 0.2 });
            io.observe(showcaseDescEl);
        } else {
            runDescReveal();
        }
    }

    /* ==========================================================================
       ÖZEL #cc0000 VİDEO OYNATICI MANTIĞI
       ========================================================================== */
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
        volumeSlider.style.background = `linear-gradient(to right, var(--aa-red) 0%, var(--aa-red) ${pct}%, rgba(255,255,255,0.24) ${pct}%)`;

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
        videoLayer.classList.toggle('is-playing', playing);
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

    function stopAndExitVideo(unloadSource) {
        if (videoEl) {
            videoEl.pause();
            try {
                videoEl.currentTime = 0;
            } catch (err) {}
            if (unloadSource) {
                videoEl.removeAttribute('src');
                videoEl.load();
                state.loadedVideoSrc = null;
            }
        }
        state.isVideoMode = false;
        videoLayer.hidden = true;
        videoLayer.classList.remove('is-playing');
        document.body.classList.remove('aa-video-hover');

        state.cardEls.forEach(function (card) {
            card.classList.remove('is-video-mode');
        });

        updateModeButtonUI();
        updatePlayUI();
        updateTimelineUI();
    }

    function enterVideoMode() {
        const item = AA_ARTWORKS[state.activeIndex];
        const activeCard = state.cardEls[state.activeIndex];
        if (!item || !item.video || !activeCard) return;

        state.isVideoMode = true;
        activeCard.classList.add('is-video-mode');
        if (videoLayer.parentNode !== activeCard) {
            activeCard.appendChild(videoLayer);
        }
        videoLayer.hidden = false;

        const targetSrc = safeUrl(item.video);
        if (state.loadedVideoSrc !== targetSrc) {
            videoEl.pause();
            videoEl.src = targetSrc;
            videoEl.load();
            state.loadedVideoSrc = targetSrc;
            updateTimelineUI();
        }

        updateModeButtonUI();
        videoEl.play().catch(function () {
            updatePlayUI();
        });
    }

    function toggleVideoPlay() {
        if (!state.isVideoMode) {
            enterVideoMode();
            return;
        }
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

    function updateModeButtonUI() {
        if (!modeToggleBtn) return;
        if (state.isVideoMode) {
            modeToggleBtn.innerHTML = '&#8592; COVER';
            modeToggleBtn.classList.add('is-video-active');
            modeToggleBtn.setAttribute('aria-label', 'Kapak görseline dön');
        } else {
            modeToggleBtn.innerHTML = 'VIDEO &#8594;';
            modeToggleBtn.classList.remove('is-video-active');
            modeToggleBtn.setAttribute('aria-label', 'Videoyu oynat');
        }
    }

    /* ==========================================================================
       3D PERSPEKTİF DİKEY KART DESTESİ
       ========================================================================== */
    function ensureCardsBuilt() {
        if (state.cardsBuilt) return;
        state.cardsBuilt = true;

        stackStageEl.innerHTML = '';
        state.cardEls = [];

        AA_ARTWORKS.forEach(function (item, idx) {
            const card = document.createElement('div');
            card.className = 'aa-card';
            card.setAttribute('data-index', String(idx));
            card.setAttribute('role', 'group');
            card.setAttribute('aria-label', item.title);

            const coverWrap = document.createElement('div');
            coverWrap.className = 'aa-card-cover-wrap';

            const img = document.createElement('img');
            img.className = 'aa-card-cover';
            img.src = safeUrl(item.cover);
            img.alt = item.title;
            img.loading = 'lazy';
            img.decoding = 'async';
            img.setAttribute('draggable', 'false');

            const badge = document.createElement('div');
            badge.className = 'aa-card-play-badge';
            badge.innerHTML = '<span class="aa-card-play-pill">' + SVG_PLAY + '<span>PLAY VIDEO</span></span>';

            coverWrap.appendChild(img);
            coverWrap.appendChild(badge);
            card.appendChild(coverWrap);

            card.addEventListener('click', function (e) {
                // Video katmanına tıklamaları kart seçimine çevirme
                if (videoLayer.contains(e.target)) return;
                if (idx === state.activeIndex) {
                    if (!state.isVideoMode) {
                        enterVideoMode();
                    }
                } else {
                    selectIndex(idx);
                }
            });

            stackStageEl.appendChild(card);
            state.cardEls.push(card);
        });

        if (counterTotalEl) {
            counterTotalEl.textContent = '0' + AA_ARTWORKS.length;
        }
    }

    function computeCircularOffset(idx, activeIdx, total) {
        let diff = idx - activeIdx;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        return diff;
    }

    function renderActiveState(animateTitle) {
        const total = AA_ARTWORKS.length;
        const item = AA_ARTWORKS[state.activeIndex];
        if (!item) return;

        state.cardEls.forEach(function (card, idx) {
            const offset = computeCircularOffset(idx, state.activeIndex, total);
            card.setAttribute('data-offset', String(offset));
            card.setAttribute('aria-hidden', offset === 0 ? 'false' : 'true');
        });

        const numStr = '0' + (state.activeIndex + 1);
        if (counterCurEl) counterCurEl.textContent = numStr;
        if (workIndexEl) workIndexEl.textContent = numStr + ' / 0' + total;
        if (workYearEl) workYearEl.textContent = item.year;
        if (workLinkEl) {
            workLinkEl.href = item.youtubeUrl;
            workLinkEl.setAttribute('aria-label', item.title + ' — Watch on YouTube');
        }

        if (workTitleEl) {
            if (animateTitle) {
                animateAsciiDecode(workTitleEl, item.title, 920);
            } else {
                cancelAsciiDecode(workTitleEl);
                workTitleEl.textContent = item.title;
            }
        }
        updateSearchCounterUI();
    }

    function updateSearchCounterUI() {
        if (!searchCounterEl) return;
        const normQuery = normalizeSearchText(state.searchQuery);
        if (!normQuery) {
            searchCounterEl.hidden = true;
            searchCounterEl.textContent = '';
            if (searchEmptyEl) searchEmptyEl.hidden = true;
            state.cardEls.forEach(function (card) {
                card.classList.remove('is-search-dimmed');
            });
            return;
        }

        const totalMatched = state.matchedIndices.length;
        if (totalMatched === 0) {
            searchCounterEl.textContent = '0 / 0';
            searchCounterEl.hidden = false;
            if (searchEmptyEl) searchEmptyEl.hidden = false;
            state.cardEls.forEach(function (card) {
                card.classList.add('is-search-dimmed');
            });
            return;
        }

        const pos = state.matchedIndices.indexOf(state.activeIndex);
        const displayPos = pos !== -1 ? pos + 1 : 1;
        searchCounterEl.textContent = displayPos + ' / ' + totalMatched;
        searchCounterEl.hidden = false;
        if (searchEmptyEl) searchEmptyEl.hidden = true;

        state.cardEls.forEach(function (card, idx) {
            card.classList.toggle('is-search-dimmed', state.matchedIndices.indexOf(idx) === -1);
        });
    }

    function applySearchFilter() {
        const normQuery = normalizeSearchText(state.searchQuery);
        if (!normQuery) {
            state.matchedIndices = AA_ARTWORKS.map(function (_, i) { return i; });
            updateSearchCounterUI();
            return;
        }

        const matches = [];
        for (let i = 0; i < AA_SEARCH_HAYSTACKS.length; i++) {
            if (AA_SEARCH_HAYSTACKS[i].indexOf(normQuery) !== -1) {
                matches.push(i);
            }
        }
        state.matchedIndices = matches;

        if (matches.length > 0 && state.activeIndex !== matches[0]) {
            selectIndex(matches[0]);
        } else {
            updateSearchCounterUI();
        }
    }

    function openSearch() {
        if (!searchBoxEl || !searchInputEl || !searchToggleBtn) return;
        state.searchOpen = true;
        searchBoxEl.classList.add('is-open');
        searchToggleBtn.setAttribute('aria-expanded', 'true');
        searchInputEl.tabIndex = 0;
        requestAnimationFrame(function () {
            searchInputEl.focus();
        });
    }

    function closeSearch(clearText) {
        if (!searchBoxEl || !searchInputEl || !searchToggleBtn) return;
        state.searchOpen = false;
        searchBoxEl.classList.remove('is-open');
        searchToggleBtn.setAttribute('aria-expanded', 'false');
        searchInputEl.tabIndex = -1;
        searchInputEl.blur();
        if (clearText) {
            searchInputEl.value = '';
            state.searchQuery = '';
            applySearchFilter();
        }
    }

    function selectIndex(nextIndex) {
        const total = AA_ARTWORKS.length;
        const wrapped = ((nextIndex % total) + total) % total;
        if (wrapped === state.activeIndex && state.open) {
            updateSearchCounterUI();
            return;
        }

        stopAndExitVideo(true);
        state.activeIndex = wrapped;
        renderActiveState(true);
    }

    function stepCard(delta) {
        if (!state.open) return;
        const now = Date.now();
        if (now - state.lastNavAt < 320) return;
        state.lastNavAt = now;

        const normQuery = normalizeSearchText(state.searchQuery);
        if (normQuery) {
            const matches = state.matchedIndices;
            if (!matches.length) return;
            const curPos = matches.indexOf(state.activeIndex);
            const nextPos = curPos === -1
                ? 0
                : ((curPos + delta) % matches.length + matches.length) % matches.length;
            selectIndex(matches[nextPos]);
            return;
        }

        selectIndex(state.activeIndex + delta);
    }

    /* ==========================================================================
       MODAL AÇMA / KAPAMA & TEMİZ URL SENKRONU
       ========================================================================== */
    function openModal(skipUrlUpdate) {
        ensureCardsBuilt();
        if (!state.open) {
            state.open = true;
            modalEl.classList.add('is-open');
            modalEl.setAttribute('aria-hidden', 'false');
            document.body.classList.add('aa-modal-open');
            if (typeof window.checkHeaderOverlap === 'function') {
                window.checkHeaderOverlap();
            }
        }
        stopAndExitVideo(false);
        renderActiveState(true);

        if (!skipUrlUpdate) {
            updateUrl(AA_SERIES_URL);
        }
    }

    function closeModal(skipUrlUpdate) {
        if (!state.open) return;
        stopAndExitVideo(true);
        closeSearch(true);
        cancelAsciiDecode(workTitleEl);
        state.open = false;
        modalEl.classList.remove('is-open');
        modalEl.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('aa-modal-open');
        document.body.classList.remove('aa-video-hover');

        if (!skipUrlUpdate) {
            updateUrl(AA_PROJECTS_URL);
        }
        if (typeof window.checkHeaderOverlap === 'function') {
            window.checkHeaderOverlap();
        }
    }

    /* ==========================================================================
       ETKİLEŞİM DİNLEYİCİLERİ
       ========================================================================== */
    triggerEl.addEventListener('click', function () {
        openModal(false);
    });

    triggerEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(false);
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            closeModal(false);
        });
    }

    const modalBodyEl = modalEl.querySelector('.aa-modal-body');
    const stackColEl = modalEl.querySelector('.aa-stack-col');

    modalEl.addEventListener('click', function (e) {
        if (e.target === modalEl || e.target === modalBodyEl || e.target === stackColEl || e.target === stackStageEl) {
            closeModal(false);
        }
    });

    if (searchToggleBtn && searchInputEl) {
        searchToggleBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (state.searchOpen) {
                closeSearch(true);
            } else {
                openSearch();
            }
        });

        searchInputEl.addEventListener('input', function () {
            state.searchQuery = searchInputEl.value;
            applySearchFilter();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            stepCard(-1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            stepCard(1);
        });
    }

    if (modeToggleBtn) {
        modeToggleBtn.addEventListener('click', function () {
            if (state.isVideoMode) {
                stopAndExitVideo(false);
            } else {
                enterVideoMode();
            }
        });
    }

    // Fare tekerleğiyle 3D kart destesinde dikey geçiş
    let wheelAccum = 0;
    let wheelResetTimer = null;

    modalEl.addEventListener('wheel', function (e) {
        if (!state.open) return;
        if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
        e.preventDefault();

        wheelAccum += e.deltaY;
        if (wheelResetTimer) clearTimeout(wheelResetTimer);
        wheelResetTimer = setTimeout(function () {
            wheelAccum = 0;
        }, 160);

        if (Math.abs(wheelAccum) >= 34) {
            const dir = wheelAccum > 0 ? 1 : -1;
            wheelAccum = 0;
            stepCard(dir);
        }
    }, { passive: false });

    // Dokunmatik dikey kaydırma (swipe)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchActive = false;

    stackStageEl.addEventListener('touchstart', function (e) {
        if (!state.open || e.touches.length !== 1) {
            touchActive = false;
            return;
        }
        if (timelineEl.contains(e.target) || volumeSlider.contains(e.target)) {
            touchActive = false;
            return;
        }
        touchActive = true;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    stackStageEl.addEventListener('touchend', function (e) {
        if (!touchActive || !state.open || !e.changedTouches.length) return;
        touchActive = false;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dy) >= 44 && Math.abs(dy) > Math.abs(dx) * 1.25) {
            stepCard(dy < 0 ? 1 : -1);
        }
    }, { passive: true });

    // Klavye kısayolları (ESC önce aramayı kapatır; Yukarı/Aşağı deste, Sağ/Sol video↔kapak, Boşluk oynat/duraklat)
    document.addEventListener('keydown', function (e) {
        if (!state.open) return;
        const typingInSearch = document.activeElement && document.activeElement === searchInputEl;

        if (e.key === 'Escape') {
            e.preventDefault();
            if (state.searchOpen) {
                closeSearch(true);
                return;
            }
            closeModal(false);
            return;
        }

        if (typingInSearch) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            stepCard(1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            stepCard(-1);
        } else if (e.key === 'ArrowRight') {
            if (!state.isVideoMode) {
                e.preventDefault();
                enterVideoMode();
            }
        } else if (e.key === 'ArrowLeft') {
            if (state.isVideoMode) {
                e.preventDefault();
                stopAndExitVideo(false);
            }
        } else if (e.key === ' ' && state.isVideoMode) {
            if (document.activeElement && (document.activeElement.tagName === 'BUTTON' || document.activeElement.tagName === 'A')) return;
            e.preventDefault();
            toggleVideoPlay();
        }
    });

    // Video oynatıcı olayları
    videoLayer.addEventListener('mouseenter', function () {
        document.body.classList.add('aa-video-hover');
    });
    videoLayer.addEventListener('mouseleave', function () {
        document.body.classList.remove('aa-video-hover');
    });

    videoWrap.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleVideoPlay();
    });

    centerPlayBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleVideoPlay();
    });

    playPauseBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleVideoPlay();
    });

    if (coverReturnBtn) {
        coverReturnBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            stopAndExitVideo(false);
        });
    }

    videoEl.addEventListener('play', updatePlayUI);
    videoEl.addEventListener('pause', updatePlayUI);
    videoEl.addEventListener('ended', updatePlayUI);
    videoEl.addEventListener('timeupdate', function () {
        if (!state.isSeeking) updateTimelineUI();
    });
    videoEl.addEventListener('loadedmetadata', updateTimelineUI);
    videoEl.addEventListener('progress', updateTimelineUI);
    videoEl.addEventListener('volumechange', updateVolumeUI);

    timelineEl.addEventListener('pointerdown', function (e) {
        e.stopPropagation();
        state.isSeeking = true;
        timelineEl.classList.add('is-seeking');
        try {
            timelineEl.setPointerCapture(e.pointerId);
        } catch (err) {}
        seekFromClientX(e.clientX);
    });

    timelineEl.addEventListener('pointermove', function (e) {
        if (!state.isSeeking) return;
        e.stopPropagation();
        seekFromClientX(e.clientX);
    });

    function endSeek(e) {
        if (!state.isSeeking) return;
        e.stopPropagation();
        state.isSeeking = false;
        timelineEl.classList.remove('is-seeking');
        try {
            timelineEl.releasePointerCapture(e.pointerId);
        } catch (err) {}
    }

    timelineEl.addEventListener('pointerup', endSeek);
    timelineEl.addEventListener('pointercancel', endSeek);

    muteBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (videoEl.muted || videoEl.volume === 0) {
            videoEl.muted = false;
            videoEl.volume = state.lastVolume > 0.05 ? state.lastVolume : 0.7;
        } else {
            state.lastVolume = videoEl.volume;
            videoEl.muted = true;
        }
        updateVolumeUI();
    });

    volumeSlider.addEventListener('input', function (e) {
        e.stopPropagation();
        const val = parseFloat(volumeSlider.value);
        videoEl.volume = isNaN(val) ? 1 : val;
        videoEl.muted = videoEl.volume === 0;
        if (videoEl.volume > 0) state.lastVolume = videoEl.volume;
        updateVolumeUI();
    });

    volumeSlider.addEventListener('click', function (e) {
        e.stopPropagation();
    });

    // İlk UI başlatma
    updatePlayUI();
    updateVolumeUI();
    updateTimelineUI();
    updateModeButtonUI();

    /* ==========================================================================
       DOĞRUDAN TEMİZ URL (/projects/AsciiAnatolia) AÇILIŞ YÖNLENDİRMESİ
       ========================================================================== */
    function checkInitialDeepLink() {
        let shouldOpen = false;

        try {
            const stored = sessionStorage.getItem(AA_STORAGE_KEY);
            if (stored) {
                sessionStorage.removeItem(AA_STORAGE_KEY);
                shouldOpen = true;
            }
        } catch (err) {}

        if (!shouldOpen) {
            const params = new URLSearchParams(window.location.search);
            const aaParam = (params.get('aa') || '').trim().toLowerCase();
            if (aaParam === 'series' || aaParam === 'asciianatolia') {
                shouldOpen = true;
            }
        }

        if (!shouldOpen) {
            const pathNorm = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
            if (pathNorm === 'projects/asciianatolia') {
                shouldOpen = true;
            }
        }

        if (shouldOpen) {
            openModal(false);
        }
    }

    checkInitialDeepLink();
})();
