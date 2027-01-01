/* ==========================================================================
   GAME STATION — SECTOR 9 + SYNTHESIS GEÇİŞİ, TEMİZ URL & FULLSCREEN KONTROLÜ
   ========================================================================== */
(function () {
    'use strict';

    const GS_PROJECTS_URL = '/projects';
    const GS_SYNTHESIS_URL = '/projects/SYNTHESIS';
    const GS_STORAGE_KEY = 'mbk_gs_deep_link';
    const SYNTHESIS_GAME_SRC = '/projects/SYNTHESIS/SYNTHESIS.html';
    const SYNTHESIS_YT_SRC = 'https://www.youtube.com/embed/QpxQ598nAjE?rel=0';

    const sectionEl = document.getElementById('game-station-section');
    const tabBtns = Array.from(document.querySelectorAll('.gs-tab-btn'));
    const panelSector9 = document.getElementById('gs-panel-sector9');
    const panelSynthesis = document.getElementById('gs-panel-synthesis');
    if (!sectionEl || !panelSector9 || !panelSynthesis) return;

    const crtScreenEl = document.getElementById('gs-synthesis-crt-screen');
    const tvZoneSynthesis = document.getElementById('tv-zone-synthesis');
    const itchZoneSynthesis = document.getElementById('itch-zone-synthesis');
    const ytFrame = document.getElementById('gs-synthesis-yt');
    const gameFrame = document.getElementById('gs-synthesis-game');
    const runBtn = document.getElementById('gs-run-synthesis');
    const stopBtn = document.getElementById('gs-stop-synthesis');
    const fullscreenBtn = document.getElementById('gs-fullscreen-synthesis');
    const synthesisInfoPanel = document.getElementById('gs-synthesis-info');
    const synthesisGenreText = document.getElementById('gs-synthesis-genre');
    const synthesisDetailBtn = document.getElementById('gs-open-synthesis-modal');
    const synthesisModal = document.getElementById('synthesis-modal');
    const synthesisModalClose = document.getElementById('gs-close-synthesis-modal');

    const state = {
        activeGame: 'sector9', // 'sector9' | 'synthesis'
        gameRunning: false,
        ytLoaded: false
    };

    function updateUrl(cleanPath) {
        try {
            if (window.location.pathname !== cleanPath || window.location.search) {
                window.history.replaceState(null, '', cleanPath);
            }
        } catch (err) {}
    }

    function ensureYouTubeLoaded() {
        if (!ytFrame || state.ytLoaded) return;
        ytFrame.src = SYNTHESIS_YT_SRC;
        state.ytLoaded = true;
    }

    function stopSynthesisGame() {
        if (document.fullscreenElement === crtScreenEl && document.exitFullscreen) {
            document.exitFullscreen().catch(function () {});
        }
        state.gameRunning = false;
        if (gameFrame) {
            gameFrame.hidden = true;
            if (gameFrame.getAttribute('src')) {
                gameFrame.removeAttribute('src');
            }
        }
        if (ytFrame) {
            ytFrame.hidden = false;
        }
        if (fullscreenBtn) {
            fullscreenBtn.hidden = true;
        }
        if (runBtn) {
            runBtn.hidden = false;
        }
        if (stopBtn) {
            stopBtn.hidden = true;
        }
    }

    function runSynthesisGame() {
        if (!gameFrame) return;
        state.gameRunning = true;
        if (ytFrame) {
            ytFrame.hidden = true;
            // YouTube videosu çalıyorsa durdur
            if (state.ytLoaded) {
                ytFrame.src = SYNTHESIS_YT_SRC;
            }
        }
        gameFrame.src = SYNTHESIS_GAME_SRC;
        gameFrame.hidden = false;
        if (fullscreenBtn) {
            fullscreenBtn.hidden = false;
        }
        if (runBtn) {
            runBtn.hidden = true;
        }
        if (stopBtn) {
            stopBtn.hidden = false;
        }
        updateUrl(GS_SYNTHESIS_URL);
    }

    function switchGame(gameId, skipUrlUpdate) {
        const nextGame = gameId === 'synthesis' ? 'synthesis' : 'sector9';
        state.activeGame = nextGame;

        tabBtns.forEach(function (btn) {
            const isMatch = btn.getAttribute('data-game') === nextGame;
            btn.classList.toggle('is-active', isMatch);
            btn.setAttribute('aria-selected', String(isMatch));
        });

        if (nextGame === 'synthesis') {
            panelSector9.hidden = true;
            panelSynthesis.hidden = false;
            ensureYouTubeLoaded();
            if (!skipUrlUpdate) {
                updateUrl(GS_SYNTHESIS_URL);
            }
        } else {
            stopSynthesisGame();
            panelSynthesis.hidden = true;
            panelSector9.hidden = false;
            if (!skipUrlUpdate) {
                updateUrl(GS_PROJECTS_URL);
            }
        }

        if (typeof window.checkHeaderOverlap === 'function') {
            window.checkHeaderOverlap();
        }
    }

    function updateFullscreenBtnUI() {
        if (!fullscreenBtn) return;
        const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
        fullscreenBtn.textContent = isFs ? '✕ EXIT FULLSCREEN' : '⛶ FULLSCREEN';
    }

    function toggleSynthesisFullscreen() {
        if (!crtScreenEl) return;
        const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
        if (isFs) {
            if (document.exitFullscreen) {
                document.exitFullscreen().catch(function () {});
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            }
            return;
        }

        const target = crtScreenEl;
        if (target.requestFullscreen) {
            target.requestFullscreen().catch(function () {
                if (gameFrame && gameFrame.requestFullscreen) {
                    gameFrame.requestFullscreen().catch(function () {});
                }
            });
        } else if (target.webkitRequestFullscreen) {
            target.webkitRequestFullscreen();
        }
    }

    // --- SYNTHESIS DETAY MODALI ---
    function openSynthesisModal() {
        if (!synthesisModal) return;
        synthesisModal.classList.add('active');
        synthesisModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeSynthesisModal() {
        if (!synthesisModal || !synthesisModal.classList.contains('active')) return;
        synthesisModal.classList.remove('active');
        synthesisModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // --- OLAY DİNLEYİCİLERİ ---
    tabBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const targetGame = btn.getAttribute('data-game');
            switchGame(targetGame, false);
        });
    });

    if (runBtn) {
        runBtn.addEventListener('click', runSynthesisGame);
    }

    if (stopBtn) {
        stopBtn.addEventListener('click', stopSynthesisGame);
    }

    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', toggleSynthesisFullscreen);
    }

    document.addEventListener('fullscreenchange', updateFullscreenBtnUI);
    document.addEventListener('webkitfullscreenchange', updateFullscreenBtnUI);

    if (synthesisInfoPanel) {
        synthesisInfoPanel.addEventListener('click', openSynthesisModal);
        if (synthesisGenreText) {
            synthesisInfoPanel.addEventListener('mouseenter', function () {
                synthesisGenreText.classList.add('active-glow');
            });
            synthesisInfoPanel.addEventListener('mouseleave', function () {
                synthesisGenreText.classList.remove('active-glow');
            });
        }
    }

    if (synthesisDetailBtn) {
        synthesisDetailBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            openSynthesisModal();
        });
    }

    if (synthesisModalClose) {
        synthesisModalClose.addEventListener('click', closeSynthesisModal);
    }

    if (synthesisModal) {
        synthesisModal.addEventListener('click', function (e) {
            if (e.target === synthesisModal) {
                closeSynthesisModal();
            }
        });
    }

    window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && synthesisModal && synthesisModal.classList.contains('active')) {
            e.preventDefault();
            closeSynthesisModal();
        }
    });

    // CRT / oyun ve itch.io kutusu üzerinde yeşil özel imleci gizle
    const hideCursor = function () { document.body.classList.add('tv-active'); };
    const showCursor = function () { document.body.classList.remove('tv-active'); };
    if (tvZoneSynthesis) {
        tvZoneSynthesis.addEventListener('mouseenter', hideCursor);
        tvZoneSynthesis.addEventListener('mouseleave', showCursor);
    }
    if (itchZoneSynthesis) {
        itchZoneSynthesis.addEventListener('mouseenter', hideCursor);
        itchZoneSynthesis.addEventListener('mouseleave', showCursor);
    }

    // --- DERİN BAĞLANTI (/projects/SYNTHESIS DOĞRUDAN GİRİŞ & F5 YENİLEME) ---
    function applySynthesisDeepLink() {
        let shouldOpenSynthesis = false;

        try {
            const raw = sessionStorage.getItem(GS_STORAGE_KEY);
            if (raw) {
                sessionStorage.removeItem(GS_STORAGE_KEY);
                if (raw.toLowerCase() === 'synthesis') {
                    shouldOpenSynthesis = true;
                }
            }
        } catch (err) {}

        if (!shouldOpenSynthesis && window.location.search) {
            const params = new URLSearchParams(window.location.search);
            const g = params.get('game');
            if (g && g.toLowerCase() === 'synthesis') {
                shouldOpenSynthesis = true;
            }
        }

        if (!shouldOpenSynthesis) {
            const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
            if (cleanPath === 'projects/synthesis') {
                shouldOpenSynthesis = true;
            }
        }

        if (!shouldOpenSynthesis) return;

        // Oyun kendiliğinden başlamaz; SYNTHESIS sekmesi açılır ve URL /projects/SYNTHESIS olarak kalır
        switchGame('synthesis', false);
        setTimeout(function () {
            if (sectionEl && typeof sectionEl.scrollIntoView === 'function') {
                sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 120);
    }

    updateFullscreenBtnUI();
    applySynthesisDeepLink();
})();
