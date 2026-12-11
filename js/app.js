/**
 * KidzTube - Kid-Safe Video Platform
 * Complete application logic: routing, video player, parental controls, localStorage persistence
 */

(function() {
  'use strict';

  // ------------------------------------------------------------------
  // Mock video dataset (20+ kid-safe videos)
  // ------------------------------------------------------------------
  const VIDEOS = [
    {
      id: 'v1',
      title: 'The Adventures of Luna the Cat',
      channel: 'Kitty Tales',
      views: '1.2M views',
      age: '2 days ago',
      duration: '4:12',
      category: 'cartoons',
      thumbnail: 'https://images.unsplash.com/photo-1518791841237-8f9ae24b7e17?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      verified: true,
      description: 'Join Luna on her colorful adventures through the rainbow forest!'
    },
    {
      id: 'v2',
      title: 'ABC Song for Kids',
      channel: 'Learning Stars',
      views: '8.5M views',
      age: '1 week ago',
      duration: '2:30',
      category: 'learning',
      thumbnail: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      verified: true,
      description: 'Sing along with the alphabet and learn your ABCs!'
    },
    {
      id: 'v3',
      title: 'Twinkle Twinkle Little Star',
      channel: 'Nursery Rhymes TV',
      views: '15M views',
      age: '3 weeks ago',
      duration: '1:45',
      category: 'nursery',
      thumbnail: 'https://images.unsplash.com/photo-1534797531071-2e63a833690c?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      verified: true,
      description: 'A soothing bedtime lullaby for little ones.'
    },
    {
      id: 'v4',
      title: 'Exploring the Solar System',
      channel: 'Space Kids',
      views: '3.1M views',
      age: '1 month ago',
      duration: '5:20',
      category: 'science',
      thumbnail: 'https://images.unsplash.com/photo-1462331942022-5a986868300f?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      verified: true,
      description: 'Travel to the planets and learn about space!'
    },
    {
      id: 'v5',
      title: 'Paper Craft: Make a Paper Airplane',
      channel: 'Crafty Kids',
      views: '2.4M views',
      age: '2 weeks ago',
      duration: '3:10',
      category: 'art',
      thumbnail: 'https://images.unsplash.com/photo-1513364776143-70904e039f03?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      verified: true,
      description: 'Fold your own paper airplane and watch it fly!'
    },
    {
      id: 'v6',
      title: 'The Sleepy Bear Bedtime Story',
      channel: 'Bedtime Friends',
      views: '6.7M views',
      age: '5 days ago',
      duration: '6:00',
      category: 'bedtime',
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4',
      verified: true,
      description: 'A gentle story to help you fall asleep.'
    },
    {
      id: 'v7',
      title: 'Maze Runner: Kid-Safe Adventure',
      channel: 'Game Galaxy',
      views: '4.3M views',
      age: '1 day ago',
      duration: '7:15',
      category: 'gaming',
      thumbnail: 'https://images.unsplash.com/photo-1550745166-6dc09769c28a?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
      verified: true,
      description: 'Navigate the maze and find the treasure!'
    },
    {
      id: 'v8',
      title: 'The Wheels on the Bus',
      channel: 'Nursery Rhymes TV',
      views: '22M views',
      age: '2 months ago',
      duration: '2:10',
      category: 'nursery',
      thumbnail: 'https://images.unsplash.com/photo-1571019613352-5b9e884452f5?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      verified: true,
      description: 'Sing and dance with the wheels on the bus!'
    },
    {
      id: 'v9',
      title: 'Counting to 100',
      channel: 'Learning Stars',
      views: '5.2M views',
      age: '3 weeks ago',
      duration: '3:40',
      category: 'learning',
      thumbnail: 'https://images.unsplash.com/photo-1509062522246-3bfb5a656e33?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      verified: true,
      description: 'Learn to count to 100 with fun animations!'
    },
    {
      id: 'v10',
      title: 'Rainbow Painting Tutorial',
      channel: 'Crafty Kids',
      views: '1.8M views',
      age: '1 week ago',
      duration: '4:00',
      category: 'art',
      thumbnail: 'https://images.unsplash.com/photo-1513364776143-70904e039f03?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      verified: true,
      description: 'Paint a beautiful rainbow with us!'
    },
    {
      id: 'v11',
      title: 'Moon Phases Explained',
      channel: 'Space Kids',
      views: '2.9M views',
      age: '2 weeks ago',
      duration: '4:50',
      category: 'science',
      thumbnail: 'https://images.unsplash.com/photo-1419242230175-5960e2c4a941?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      verified: true,
      description: 'Learn why the moon changes shape every night.'
    },
    {
      id: 'v12',
      title: 'Goodnight Moon Story',
      channel: 'Bedtime Friends',
      views: '9.1M views',
      age: '1 month ago',
      duration: '5:30',
      category: 'bedtime',
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      verified: true,
      description: 'Say goodnight to everything around you.'
    },
    {
      id: 'v13',
      title: 'Puzzle Quest: Match the Shapes',
      channel: 'Game Galaxy',
      views: '3.7M views',
      age: '4 days ago',
      duration: '6:45',
      category: 'gaming',
      thumbnail: 'https://images.unsplash.com/photo-1550745166-6dc09769c28a?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4',
      verified: true,
      description: 'Match shapes and solve puzzles!'
    },
    {
      id: 'v14',
      title: 'Old MacDonald Had a Farm',
      channel: 'Nursery Rhymes TV',
      views: '18M views',
      age: '6 weeks ago',
      duration: '2:20',
      category: 'nursery',
      thumbnail: 'https://images.unsplash.com/photo-1571019613352-5b9e884452f5?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
      verified: true,
      description: 'E-I-E-I-O! Sing along with farm animals.'
    },
    {
      id: 'v15',
      title: 'Colors of the Rainbow',
      channel: 'Learning Stars',
      views: '4.6M views',
      age: '3 days ago',
      duration: '2:55',
      category: 'learning',
      thumbnail: 'https://images.unsplash.com/photo-1509062522246-3bfb5a656e33?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      verified: true,
      description: 'Learn all the colors with fun songs!'
    },
    {
      id: 'v16',
      title: 'Superhero Cartoon Adventure',
      channel: 'Kitty Tales',
      views: '7.3M views',
      age: '1 week ago',
      duration: '8:00',
      category: 'cartoons',
      thumbnail: 'https://images.unsplash.com/photo-1518791841237-8f9ae24b7e17?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      verified: true,
      description: 'Be a hero and save the day!'
    },
    {
      id: 'v17',
      title: 'Origami Crane Tutorial',
      channel: 'Crafty Kids',
      views: '2.1M views',
      age: '2 weeks ago',
      duration: '5:15',
      category: 'art',
      thumbnail: 'https://images.unsplash.com/photo-1513364776143-70904e039f03?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      verified: true,
      description: 'Fold a beautiful paper crane.'
    },
    {
      id: 'v18',
      title: 'Stars and Constellations',
      channel: 'Space Kids',
      views: '3.8M views',
      age: '1 month ago',
      duration: '4:30',
      category: 'science',
      thumbnail: 'https://images.unsplash.com/photo-1419242230175-5960e2c4a941?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      verified: true,
      description: 'Find the constellations in the night sky.'
    },
    {
      id: 'v19',
      title: 'The Gentle Owl Bedtime Tale',
      channel: 'Bedtime Friends',
      views: '5.9M views',
      age: '1 week ago',
      duration: '4:45',
      category: 'bedtime',
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      verified: true,
      description: 'A quiet story about a wise old owl.'
    },
    {
      id: 'v20',
      title: 'Dance Party Music',
      channel: 'Music Magic',
      views: '11M views',
      age: '3 days ago',
      duration: '3:30',
      category: 'music',
      thumbnail: 'https://images.unsplash.com/photo-1516431653847-c4f9c28f1b3d?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4',
      verified: true,
      description: 'Get up and dance to happy music!'
    },
    {
      id: 'v21',
      title: 'Phonics Song A to Z',
      channel: 'Learning Stars',
      views: '12M views',
      age: '2 months ago',
      duration: '2:50',
      category: 'learning',
      thumbnail: 'https://images.unsplash.com/photo-1509062522246-3bfb5a656e33?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
      verified: true,
      description: 'Learn letter sounds with the phonics song!'
    },
    {
      id: 'v22',
      title: 'Baby Shark Dance',
      channel: 'Nursery Rhymes TV',
      views: '50M views',
      age: '1 year ago',
      duration: '2:15',
      category: 'nursery',
      thumbnail: 'https://images.unsplash.com/photo-1571019613352-5b9e884452f5?w=640&q=80',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      verified: true,
      description: 'Doo doo doo doo doo doo!'
    }
  ];

  // ------------------------------------------------------------------
  // Default state
  // ------------------------------------------------------------------
  const DEFAULT_STATE = {
    profiles: [
      {
        id: 'p1',
        name: 'Alex',
        avatar: '🐻',
        ageGroup: 'older',
        createdAt: Date.now()
      },
      {
        id: 'p2',
        name: 'Sam',
        avatar: '🦊',
        ageGroup: 'younger',
        createdAt: Date.now() + 1
      }
    ],
    activeProfileId: 'p1',
    settings: {
      pin: '1234',
      contentFilter: 'age-based',
      searchEnabled: true,
      autoplayEnabled: true,
      screenTimeLimit: 30,
      screenTimeUsed: 0,
      lastScreenTimeDate: new Date().toDateString()
    },
    watchHistory: [],
    subscriptions: [],
    blocked: {
      videos: [],
      channels: []
    }
  };

  // ------------------------------------------------------------------
  // State helpers (localStorage)
  // ------------------------------------------------------------------
  function getState() {
    try {
      const raw = localStorage.getItem('kidzTube_state');
      if (raw) {
        const parsed = JSON.parse(raw);
        return mergeDefaults(parsed, DEFAULT_STATE);
      }
    } catch (e) {
      console.warn('Failed to read state:', e);
    }
    return cloneDeep(DEFAULT_STATE);
  }

  function saveState(state) {
    try {
      localStorage.setItem('kidzTube_state', JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save state:', e);
    }
  }

  function mergeDefaults(obj, defaults) {
    const result = cloneDeep(defaults);
    for (const key in defaults) {
      if (obj[key] !== undefined) {
        if (typeof defaults[key] === 'object' && !Array.isArray(defaults[key]) && defaults[key] !== null) {
          result[key] = mergeDefaults(obj[key], defaults[key]);
        } else {
          result[key] = obj[key];
        }
      }
    }
    return result;
  }

  function cloneDeep(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // ------------------------------------------------------------------
  // App state
  // ------------------------------------------------------------------
  let state = getState();
  let currentVideoId = null;
  let autoplayTimer = null;
  let screenTimeTimer = null;
  let screenTimeStart = 0;

  // ------------------------------------------------------------------
  // DOM elements
  // ------------------------------------------------------------------
  const views = {
    home: document.getElementById('view-home'),
    watch: document.getElementById('view-watch')
  };

  const navToggle = document.getElementById('nav-toggle');
  const sidebar = document.getElementById('sidebar');
  const sidebarClose = document.getElementById('sidebar-close');
  const sidebarOverlay = document.getElementById('sidebar-overlay');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  const searchInput = document.getElementById('search-input');
  const searchSuggestions = document.getElementById('search-suggestions');
  const voiceSearch = document.getElementById('voice-search');
  const profileSwitcher = document.getElementById('profile-switcher');
  const profileAvatar = document.getElementById('profile-avatar');
  const notificationsBtn = document.getElementById('notifications-btn');
  const notificationBadge = document.getElementById('notification-badge');
  const parentLockBtn = document.getElementById('parent-lock');

  // Watch page elements
  const mainVideo = document.getElementById('main-video');
  const videoSource = document.getElementById('video-source');
  const playerOverlay = document.getElementById('player-overlay');
  const playBtn = document.getElementById('play-btn');
  const videoLoading = document.getElementById('video-loading');
  const btnPlayPause = document.getElementById('btn-play-pause');
  const videoProgress = document.getElementById('video-progress');
  const btnVolume = document.getElementById('btn-volume');
  const volumeSlider = document.getElementById('volume-slider');
  const btnSpeed = document.getElementById('btn-speed');
  const btnTheater = document.getElementById('btn-theater');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const currentTimeDisplay = document.getElementById('current-time');
  const durationDisplay = document.getElementById('duration');
  const screenLock = document.getElementById('screen-lock');

  const videoTitleEl = document.getElementById('video-title');
  const videoChannelEl = document.getElementById('video-channel');
  const verifiedBadgeEl = document.getElementById('verified-badge');
  const channelAvatarEl = document.getElementById('channel-avatar');
  const videoViewsEl = document.getElementById('video-views');
  const videoAgeEl = document.getElementById('video-age');
  const btnSubscribe = document.getElementById('btn-subscribe');
  const btnShare = document.getElementById('btn-share');
  const btnBlock = document.getElementById('btn-block');
  const reactions = document.querySelectorAll('.reaction-btn');

  const autoplayToggle = document.getElementById('autoplay-toggle');
  const upNextList = document.getElementById('up-next-list');

  // Modals
  const parentalGateModal = document.getElementById('parental-gate-modal');
  const gateClose = document.getElementById('gate-close');
  const pinEntry = document.getElementById('pin-entry');
  const pinDots = document.querySelectorAll('.pin-dot');
  const pinKeys = document.querySelectorAll('.pin-key');
  const gateError = document.getElementById('gate-error');
  const gateMath = document.getElementById('gate-math');
  const mathProblem = document.getElementById('math-problem');
  const mathAnswer = document.getElementById('math-answer');

  const parentDashboardModal = document.getElementById('parent-dashboard-modal');
  const dashboardClose = document.getElementById('dashboard-close');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const profilesList = document.getElementById('profiles-list');
  const btnAddProfile = document.getElementById('btn-add-profile');
  const contentFilterSelect = document.getElementById('content-filter');
  const searchToggleSelect = document.getElementById('search-toggle');
  const autoplaySettingSelect = document.getElementById('autoplay-setting');
  const screenTimeLimitSelect = document.getElementById('screen-time-limit');
  const parentalPinInput = document.getElementById('parental-pin');
  const historyList = document.getElementById('history-list');
  const btnClearHistory = document.getElementById('btn-clear-history');
  const blockedList = document.getElementById('blocked-list');

  const timeUpOverlay = document.getElementById('time-up-overlay');
  const timeUpTimer = document.getElementById('time-up-timer');
  const btnTimeUpOk = document.getElementById('btn-time-up-ok');

  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const toastClose = document.getElementById('toast-close');

  const emptyState = document.getElementById('empty-state');
  const videoGrid = document.getElementById('video-grid');

  // ------------------------------------------------------------------
  // Gate state
  // ------------------------------------------------------------------
  let gatePinBuffer = '';
  let gateMathAnswer = '';
  let gateMathNum1 = 0;
  let gateMathNum2 = 0;
  let gateOnUnlock = null;

  // ------------------------------------------------------------------
  // Initialization
  // ------------------------------------------------------------------
  function init() {
    renderHome();
    setupNavigation();
    setupSearch();
    setupPlayer();
    setupGate();
    setupDashboard();
    setupTimeUp();
    setupGlobal();
    updateProfileUI();
    resetScreenTimeIfNewDay();
    startScreenTimeTracking();
    checkTimeUp();
    renderBlockedBadge();
  }

  function setupNavigation() {
    // Toggle sidebar
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !expanded);
      sidebar.classList.toggle('open');
      sidebarOverlay.classList.toggle('visible');
    });

    sidebarClose.addEventListener('click', closeSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);

    sidebarLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const view = link.getAttribute('data-view');
        if (view === 'home') {
          showHome();
        } else if (view === 'dashboard') {
          openParentDashboard();
        }
        closeSidebar();
      });
    });
  }

  function closeSidebar() {
    navToggle.setAttribute('aria-expanded', 'false');
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('visible');
  }

  function showHome() {
    hideAllViews();
    views.home.classList.add('active');
    views.home.style.display = 'block';
    document.title = 'KidzTube | Kid-Safe Videos';
    window.scrollTo(0, 0);
  }

  function hideAllViews() {
    Object.values(views).forEach(v => {
      v.classList.remove('active');
      v.style.display = 'none';
    });
  }

  function setupSearch() {
    const suggestions = [
      'cartoons', 'learning', 'nursery rhymes', 'science', 'space',
      'art', 'crafts', 'bedtime stories', 'music', 'gaming'
    ];

    searchInput.addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase().trim();
      searchSuggestions.innerHTML = '';
      if (val.length > 0) {
        const filtered = suggestions.filter(s => s.includes(val)).slice(0, 6);
        if (filtered.length > 0) {
          filtered.forEach(s => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.textContent = s;
            item.addEventListener('click', () => {
              searchInput.value = s;
              searchSuggestions.style.display = 'none';
              filterVideos(s);
            });
            searchSuggestions.appendChild(item);
          });
          searchSuggestions.style.display = 'block';
        } else {
          searchSuggestions.style.display = 'none';
        }
      } else {
        searchSuggestions.style.display = 'none';
      }
    });

    searchInput.addEventListener('blur', () => {
      setTimeout(() => { searchSuggestions.style.display = 'none'; }, 200);
    });

    voiceSearch.addEventListener('click', () => {
      if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        showToast('Voice search not supported in this browser.');
        return;
      }
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.start();
      voiceSearch.style.color = 'var(--color-primary)';
      recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        searchInput.value = transcript;
        searchSuggestions.style.display = 'none';
        filterVideos(transcript);
        voiceSearch.style.color = '';
      };
      recognition.onend = () => {
        voiceSearch.style.color = '';
      };
      recognition.onerror = () => {
        voiceSearch.style.color = '';
      };
    });
  }

  function filterVideos(categoryOrSearch) {
    const pills = document.querySelectorAll('.category-pill');
    pills.forEach(p => {
      if (p.getAttribute('data-category') === categoryOrSearch || p.textContent.toLowerCase().includes(categoryOrSearch)) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });
    renderHome(categoryOrSearch);
  }

  window.resetFilters = function() {
    searchInput.value = '';
    const pills = document.querySelectorAll('.category-pill');
    pills.forEach(p => p.classList.remove('active'));
    pills[0].classList.add('active');
    renderHome();
  };

  // ------------------------------------------------------------------
  // Home rendering
  // ------------------------------------------------------------------
  function renderHome(filter) {
    const profile = getActiveProfile();
    let filtered = VIDEOS;

    if (filter && filter !== 'all') {
      filtered = VIDEOS.filter(v => v.category === filter);
    }

    // Search filter
    const searchVal = searchInput.value.trim().toLowerCase();
    if (searchVal) {
      filtered = filtered.filter(v =>
        v.title.toLowerCase().includes(searchVal) ||
        v.channel.toLowerCase().includes(searchVal)
      );
    }

    // Content filtering
    if (state.settings.contentFilter === 'approved-only') {
      filtered = filtered.filter(v => v.verified);
    }

    // Age-based filter
    if (profile && state.settings.contentFilter === 'age-based') {
      if (profile.ageGroup === 'preschool') {
        filtered = filtered.filter(v =>
          v.category === 'nursery' || v.category === 'learning' || v.category === 'bedtime'
        );
      } else if (profile.ageGroup === 'younger') {
        // All except gaming maybe fine; keep all for simplicity
      }
    }

    // Remove blocked
    filtered = filtered.filter(v => !state.blocked.videos.includes(v.id));
    filtered = filtered.filter(v => !state.blocked.channels.includes(v.channel));

    videoGrid.innerHTML = '';

    if (filtered.length === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
      filtered.forEach(video => {
        const card = document.createElement('article');
        card.className = 'video-card';
        card.setAttribute('role', 'gridcell');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `${video.title} by ${video.channel}`);
        card.innerHTML = `
          <div class="video-card-thumbnail">
            <img src="${video.thumbnail}" alt="${video.title}" loading="lazy" width="320" height="180">
            <span class="duration-badge">${video.duration}</span>
          </div>
          <div class="video-card-info">
            <div class="video-card-meta">
              <img class="channel-avatar-small" src="${video.thumbnail}" alt="" width="32" height="32">
              <h4 class="video-card-title">${escapeHtml(video.title)}</h4>
              ${video.verified ? '<span class="verified-badge-small">✓ Verified Kid-Safe</span>' : ''}
            </div>
            <p class="video-card-channel">${escapeHtml(video.channel)}</p>
            <p class="video-card-views">${video.views}</p>
          </div>
        `;
        card.addEventListener('click', () => openVideo(video.id));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openVideo(video.id);
          }
        });
        videoGrid.appendChild(card);
      });
    }
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ------------------------------------------------------------------
  // Video watch page
  // ------------------------------------------------------------------
  function openVideo(videoId) {
    const video = VIDEOS.find(v => v.id === videoId);
    if (!video) return;

    // Check time up first
    if (checkTimeUp()) return;

    currentVideoId = videoId;
    addToWatchHistory(video);

    hideAllViews();
    views.watch.classList.add('active');
    views.watch.style.display = 'block';
    document.title = `${video.title} | KidzTube`;

    // Populate UI
    videoTitleEl.textContent = video.title;
    videoChannelEl.textContent = video.channel;
    verifiedBadgeEl.style.display = video.verified ? 'flex' : 'none';
    channelAvatarEl.src = video.thumbnail;
    channelAvatarEl.alt = `${video.channel} avatar`;
    videoViewsEl.textContent = video.views;
    videoAgeEl.textContent = video.age;

    // Subscribe state
    const isSubscribed = state.subscriptions.includes(video.channel);
    btnSubscribe.textContent = isSubscribed ? 'Subscribed' : 'Subscribe';
    btnSubscribe.classList.toggle('btn-primary', isSubscribed);
    btnSubscribe.classList.toggle('btn-outline', !isSubscribed);

    // Load video
    videoSource.src = video.video;
    mainVideo.load();
    mainVideo.paused ? showPlayOverlay() : hidePlayOverlay();

    // Render up next
    renderUpNext(video);

    window.scrollTo(0, 0);
  }

  function showPlayOverlay() {
    playerOverlay.style.display = 'flex';
    playBtn.focus();
  }

  function hidePlayOverlay() {
    playerOverlay.style.display = 'none';
  }

  function setupPlayer() {
    // Play/pause overlay
    playBtn.addEventListener('click', togglePlay);
    mainVideo.addEventListener('click', togglePlay);
    mainVideo.addEventListener('play', hidePlayOverlay);
    mainVideo.addEventListener('pause', showPlayOverlay);
    mainVideo.addEventListener('waiting', () => { videoLoading.style.display = 'block'; });
    mainVideo.addEventListener('playing', () => { videoLoading.style.display = 'none'; });

    // Controls
    btnPlayPause.addEventListener('click', togglePlay);
    btnVolume.addEventListener('click', toggleMute);
    volumeSlider.addEventListener('input', (e) => {
      mainVideo.volume = parseFloat(e.target.value);
      updateVolumeIcon();
    });
    btnSpeed.addEventListener('click', () => {
      const speeds = [0.5, 1, 1.25, 1.5, 2];
      const idx = speeds.indexOf(mainVideo.playbackRate);
      const next = speeds[(idx + 1) % speeds.length];
      mainVideo.playbackRate = next;
      btnSpeed.textContent = next + '×';
      showToast(`Speed ${next}×`);
    });
    btnTheater.addEventListener('click', toggleTheater);
    btnFullscreen.addEventListener('click', toggleFullscreen);

    // Progress
    mainVideo.addEventListener('timeupdate', () => {
      const pct = (mainVideo.currentTime / mainVideo.duration) * 100 || 0;
      videoProgress.value = pct;
      currentTimeDisplay.textContent = formatTime(mainVideo.currentTime);
      if (!isNaN(mainVideo.duration)) {
        durationDisplay.textContent = formatTime(mainVideo.duration);
      }
    });
    videoProgress.addEventListener('input', (e) => {
      const time = (parseFloat(e.target.value) / 100) * mainVideo.duration;
      mainVideo.currentTime = time;
    });
    videoProgress.addEventListener('change', () => {
      // fine
    });

    // Ended -> autoplay
    mainVideo.addEventListener('ended', () => {
      if (state.settings.autoplayEnabled) {
        const upNext = getUpNextVideo();
        if (upNext) {
          startAutoplayCountdown(upNext);
        }
      }
    });

    // Screen lock
    let lockHoldTimer = null;
    let lockTapCount = 0;
    let lockLastTap = 0;

    const lockVideo = (e) => {
      if (e.type === 'dblclick') return;
      enableScreenLock();
    };

    mainVideo.addEventListener('dblclick', lockVideo);
    mainVideo.addEventListener('touchstart', (e) => {
      const now = Date.now();
      if (now - lockLastTap < 300) {
        lockTapCount++;
        if (lockTapCount >= 2) {
          disableScreenLock();
          lockTapCount = 0;
        } else {
          enableScreenLock();
        }
      } else {
        lockTapCount = 1;
      }
      lockLastTap = now;
    }, { passive: true });

    // Hold to unlock
    screenLock.addEventListener('touchstart', (e) => {
      lockHoldTimer = setTimeout(() => disableScreenLock(), 2000);
    }, { passive: true });
    screenLock.addEventListener('touchend', () => clearTimeout(lockHoldTimer));
    screenLock.addEventListener('touchcancel', () => clearTimeout(lockHoldTimer));
    screenLock.addEventListener('dblclick', disableScreenLock);
    screenLock.addEventListener('click', (e) => {
      if (e.detail >= 2) disableScreenLock();
    });
  }

  function togglePlay() {
    if (mainVideo.paused) mainVideo.play();
    else mainVideo.pause();
  }

  function toggleMute() {
    mainVideo.muted = !mainVideo.muted;
    updateVolumeIcon();
  }

  function updateVolumeIcon() {
    if (mainVideo.muted || mainVideo.volume === 0) {
      btnVolume.innerHTML = '🔇';
    } else if (mainVideo.volume < 0.5) {
      btnVolume.innerHTML = '🔉';
    } else {
      btnVolume.innerHTML = '🔊';
    }
  }

  function formatTime(sec) {
    if (isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function toggleTheater() {
    const player = document.querySelector('.player-wrapper');
    player.classList.toggle('theater');
  }

  function toggleFullscreen() {
    const player = document.querySelector('.player-wrapper');
    if (player.requestFullscreen) {
      player.requestFullscreen();
    } else if (player.webkitRequestFullscreen) {
      player.webkitRequestFullscreen();
    }
  }

  function enableScreenLock() {
    mainVideo.pause();
    screenLock.style.display = 'flex';
  }

  function disableScreenLock() {
    screenLock.style.display = 'none';
    mainVideo.play();
  }

  // ------------------------------------------------------------------
  // Engagement
  // ------------------------------------------------------------------
  reactions.forEach(btn => {
    btn.addEventListener('click', () => {
      const reaction = btn.getAttribute('data-reaction');
      reactions.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showToast(`You reacted with ${reaction}!`);
    });
  });

  btnSubscribe.addEventListener('click', () => {
    const video = VIDEOS.find(v => v.id === currentVideoId);
    if (!video) return;
    const idx = state.subscriptions.indexOf(video.channel);
    if (idx >= 0) {
      state.subscriptions.splice(idx, 1);
      btnSubscribe.textContent = 'Subscribe';
      btnSubscribe.classList.remove('btn-primary');
      btnSubscribe.classList.add('btn-outline');
      showToast('Unsubscribed');
    } else {
      state.subscriptions.push(video.channel);
      btnSubscribe.textContent = 'Subscribed';
      btnSubscribe.classList.remove('btn-outline');
      btnSubscribe.classList.add('btn-primary');
      showToast('Subscribed!');
    }
    saveState(state);
  });

  btnShare.addEventListener('click', async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link copied!');
    } catch (e) {
      showToast('Could not copy link.');
    }
  });

  btnBlock.addEventListener('click', () => {
    const video = VIDEOS.find(v => v.id === currentVideoId);
    if (!video) return;
    openParentalGate(() => {
      if (!state.blocked.videos.includes(video.id)) {
        state.blocked.videos.push(video.id);
      }
      if (!state.blocked.channels.includes(video.channel)) {
        state.blocked.channels.push(video.channel);
      }
      saveState(state);
      showToast('Video and channel blocked.');
      showHome();
    });
  });

  // ------------------------------------------------------------------
  // Up Next
  // ------------------------------------------------------------------
  function renderUpNext(currentVideo) {
    const profile = getActiveProfile();
    let related = VIDEOS.filter(v =>
      v.id !== currentVideo.id &&
      (v.category === currentVideo.category || v.channel === currentVideo.channel)
    );

    if (state.settings.contentFilter === 'approved-only') {
      related = related.filter(v => v.verified);
    }
    related = related.filter(v => !state.blocked.videos.includes(v.id));
    related = related.filter(v => !state.blocked.channels.includes(v.channel));
    related = related.slice(0, 6);

    upNextList.innerHTML = '';
    related.forEach(v => {
      const item = document.createElement('div');
      item.className = 'up-next-item';
      item.setAttribute('role', 'listitem');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-label', v.title);
      item.innerHTML = `
        <div class="up-next-thumb">
          <img src="${v.thumbnail}" alt="${v.title}" loading="lazy" width="96" height="54">
        </div>
        <div class="up-next-info">
          <h4>${escapeHtml(v.title)}</h4>
          <p>${escapeHtml(v.channel)}</p>
        </div>
      `;
      item.addEventListener('click', () => openVideo(v.id));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openVideo(v.id);
        }
      });
      upNextList.appendChild(item);
    });
  }

  function getUpNextVideo() {
    const current = VIDEOS.find(v => v.id === currentVideoId);
    if (!current) return null;
    let related = VIDEOS.filter(v =>
      v.id !== currentVideoId &&
      (v.category === current.category || v.channel === current.channel)
    );
    if (state.settings.contentFilter === 'approved-only') {
      related = related.filter(v => v.verified);
    }
    related = related.filter(v => !state.blocked.videos.includes(v.id));
    related = related.filter(v => !state.blocked.channels.includes(v.channel));
    return related[0] || null;
  }

  let autoplayCountdown = 10;
  function startAutoplayCountdown(video) {
    clearTimeout(autoplayTimer);
    autoplayCountdown = 10;
    const upNextHeader = document.querySelector('.up-next-header h3');
    const originalText = upNextHeader.textContent;
    const interval = setInterval(() => {
      autoplayCountdown--;
      upNextHeader.textContent = `Up Next (${autoplayCountdown}s)`;
      if (autoplayCountdown <= 0) {
        clearInterval(interval);
        upNextHeader.textContent = originalText;
        openVideo(video.id);
      }
    }, 1000);
    autoplayTimer = interval;
  }

  autoplayToggle.addEventListener('change', () => {
    state.settings.autoplayEnabled = autoplayToggle.checked;
    saveState(state);
    showToast(autoplayToggle.checked ? 'Autoplay enabled' : 'Autoplay disabled');
  });

  // ------------------------------------------------------------------
  // Watch history
  // ------------------------------------------------------------------
  function addToWatchHistory(video) {
    state.watchHistory = state.watchHistory.filter(h => h.videoId !== video.id);
    state.watchHistory.unshift({
      videoId: video.id,
      title: video.title,
      channel: video.channel,
      thumbnail: video.thumbnail,
      watchedAt: Date.now()
    });
    if (state.watchHistory.length > 100) state.watchHistory.pop();
    saveState(state);
  }

  // ------------------------------------------------------------------
  // Parental gate
  // ------------------------------------------------------------------
  function setupGate() {
    gateClose.addEventListener('click', closeParentalGate);

    // PIN keypad
    pinKeys.forEach(key => {
      key.addEventListener('click', () => {
        const digit = key.getAttribute('data-digit');
        const action = key.getAttribute('data-action');

        if (action === 'clear') {
          gatePinBuffer = '';
          updatePinDots();
          gateError.style.display = 'none';
          return;
        }
        if (action === 'cancel') {
          gatePinBuffer = gatePinBuffer.slice(0, -1);
          updatePinDots();
          gateError.style.display = 'none';
          return;
        }
        if (digit && gatePinBuffer.length < 4) {
          gatePinBuffer += digit;
          updatePinDots();
          if (gatePinBuffer.length === 4) {
            checkPin();
          }
        }
      });
    });

    // Math answer
    mathAnswer.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '');
      gateMathAnswer = e.target.value;
    });
    mathAnswer.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkMath();
    });
  }

  function openParentalGate(onUnlock) {
    gateOnUnlock = onUnlock;
    gatePinBuffer = '';
    gateMathAnswer = '';
    updatePinDots();
    gateError.style.display = 'none';
    gateMath.style.display = 'none';
    pinEntry.style.display = 'block';
    mathAnswer.value = '';
    generateMathProblem();
    parentalGateModal.classList.add('visible');
    parentalGateModal.style.display = 'block';
    setTimeout(() => {
      const firstKey = document.querySelector('.pin-key');
      if (firstKey) firstKey.focus();
    }, 100);
  }

  function closeParentalGate() {
    parentalGateModal.classList.remove('visible');
    setTimeout(() => {
      parentalGateModal.style.display = 'none';
    }, 250);
    gateOnUnlock = null;
  }

  function updatePinDots() {
    pinDots.forEach((dot, i) => {
      dot.classList.toggle('filled', i < gatePinBuffer.length);
    });
  }

  function checkPin() {
    if (gatePinBuffer === state.settings.pin) {
      unlockGate();
    } else {
      gateError.style.display = 'block';
      gatePinBuffer = '';
      updatePinDots();
      setTimeout(() => { gateError.style.display = 'none'; }, 1500);
    }
  }

  function generateMathProblem() {
    gateMathNum1 = Math.floor(Math.random() * 9) + 2;
    gateMathNum2 = Math.floor(Math.random() * 9) + 2;
    mathProblem.textContent = `${gateMathNum1} × ${gateMathNum2} = ?`;
    gateMathAnswer = String(gateMathNum1 * gateMathNum2);
    mathAnswer.value = '';
  }

  function checkMath() {
    if (mathAnswer.value === gateMathAnswer) {
      unlockGate();
    } else {
      gateError.style.display = 'block';
      setTimeout(() => { gateError.style.display = 'none'; generateMathProblem(); mathAnswer.value = ''; }, 1500);
    }
  }

  function unlockGate() {
    closeParentalGate();
    if (gateOnUnlock) {
      const cb = gateOnUnlock;
      gateOnUnlock = null;
      cb();
    } else {
      openParentDashboard();
    }
  }

  parentLockBtn.addEventListener('click', () => {
    openParentalGate();
  });

  // ------------------------------------------------------------------
  // Parent dashboard
  // ------------------------------------------------------------------
  function setupDashboard() {
    dashboardClose.addEventListener('click', closeParentDashboard);

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        tabPanels.forEach(p => p.classList.remove('active'));
        const panel = document.getElementById('tab-' + btn.getAttribute('data-tab'));
        if (panel) panel.classList.add('active');
        if (btn.getAttribute('data-tab') === 'history') renderHistory();
        if (btn.getAttribute('data-tab') === 'blocked') renderBlocked();
        if (btn.getAttribute('data-tab') === 'profiles') renderProfiles();
      });
    });

    btnAddProfile.addEventListener('click', addProfile);

    contentFilterSelect.addEventListener('change', (e) => {
      state.settings.contentFilter = e.target.value;
      saveState(state);
      showToast('Content filter updated');
    });
    searchToggleSelect.addEventListener('change', (e) => {
      state.settings.searchEnabled = e.target.value === 'enabled';
      saveState(state);
    });
    autoplaySettingSelect.addEventListener('change', (e) => {
      state.settings.autoplayEnabled = e.target.value === 'enabled';
      autoplayToggle.checked = state.settings.autoplayEnabled;
      saveState(state);
    });
    screenTimeLimitSelect.addEventListener('change', (e) => {
      state.settings.screenTimeLimit = e.target.value === 'none' ? 0 : parseInt(e.target.value, 10);
      saveState(state);
      showToast('Screen time limit updated');
    });
    parentalPinInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
    });
    parentalPinInput.addEventListener('blur', () => {
      if (parentalPinInput.value.length === 4) {
        state.settings.pin = parentalPinInput.value;
        saveState(state);
        showToast('PIN updated');
      }
    });

    btnClearHistory.addEventListener('click', () => {
      state.watchHistory = [];
      saveState(state);
      renderHistory();
      showToast('History cleared');
    });

    btnTimeUpOk.addEventListener('click', () => {
      timeUpOverlay.style.display = 'none';
    });
  }

  function openParentDashboard() {
    renderProfiles();
    renderSettings();
    renderHistory();
    renderBlocked();
    parentDashboardModal.classList.add('visible');
    parentDashboardModal.style.display = 'block';
  }

  function closeParentDashboard() {
    parentDashboardModal.classList.remove('visible');
    setTimeout(() => {
      parentDashboardModal.style.display = 'none';
    }, 250);
  }

  function renderSettings() {
    contentFilterSelect.value = state.settings.contentFilter;
    searchToggleSelect.value = state.settings.searchEnabled ? 'enabled' : 'disabled';
    autoplaySettingSelect.value = state.settings.autoplayEnabled ? 'enabled' : 'disabled';
    const limit = state.settings.screenTimeLimit || 0;
    screenTimeLimitSelect.value = limit === 0 ? 'none' : String(limit);
    parentalPinInput.value = state.settings.pin || '';
  }

  function renderProfiles() {
    profilesList.innerHTML = '';
    state.profiles.forEach(profile => {
      const isActive = profile.id === state.activeProfileId;
      const item = document.createElement('div');
      item.className = 'profile-item';
      item.innerHTML = `
        <div style="display:flex;align-items:center;gap:var(--spacing-sm);">
          <div style="font-size:2rem;" aria-hidden="true">${profile.avatar}</div>
          <div class="profile-info">
            <h4>${escapeHtml(profile.name)}</h4>
            <p>${ageGroupLabel(profile.ageGroup)} ${isActive ? '• Active' : ''}</p>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:var(--spacing-sm);">
          ${isActive ? '<span style="background:var(--color-primary);color:white;padding:2px 8px;border-radius:var(--radius-sm);font-size:0.75rem;">Active</span>' : ''}
          <button class="btn btn-outline btn-sm" style="margin-left:auto;" onclick="app.switchProfile('${profile.id}')">Switch</button>
          <button class="btn btn-outline btn-sm" onclick="app.editProfile('${profile.id}')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="app.deleteProfile('${profile.id}')" ${state.profiles.length <= 1 ? 'disabled' : ''}>Delete</button>
        </div>
      `;
      profilesList.appendChild(item);
    });
  }

  function ageGroupLabel(key) {
    const labels = { preschool: 'Preschool (4 & under)', younger: 'Younger (5–8)', older: 'Older (9–12)' };
    return labels[key] || key;
  }

  window.app = {
    switchProfile(id) {
      state.activeProfileId = id;
      saveState(state);
      updateProfileUI();
      renderProfiles();
      showToast('Profile switched');
      closeParentDashboard();
      showHome();
    },
    editProfile(id) {
      const profile = state.profiles.find(p => p.id === id);
      if (!profile) return;
      const name = prompt('Enter new name:', profile.name);
      if (name) {
        profile.name = name.trim() || profile.name;
        saveState(state);
        renderProfiles();
        updateProfileUI();
      }
    },
    deleteProfile(id) {
      if (state.profiles.length <= 1) return;
      if (!confirm('Delete this profile?')) return;
      state.profiles = state.profiles.filter(p => p.id !== id);
      if (state.activeProfileId === id) {
        state.activeProfileId = state.profiles[0].id;
      }
      saveState(state);
      renderProfiles();
      updateProfileUI();
      showToast('Profile deleted');
    }
  };

  function addProfile() {
    if (state.profiles.length >= 4) {
      showToast('Maximum 4 profiles reached.');
      return;
    }
    const name = prompt('Enter profile name:');
    if (!name) return;
    const avatar = prompt('Choose an avatar emoji (e.g. 🐻, 🦊, 🐰):', '🐻');
    const ageGroup = prompt('Age group (preschool, younger, older):', 'younger');
    if (!['preschool', 'younger', 'older'].includes(ageGroup)) {
      showToast('Invalid age group.');
      return;
    }
    state.profiles.push({
      id: 'p' + Date.now(),
      name: name.trim(),
      avatar: avatar || '👦',
      ageGroup,
      createdAt: Date.now()
    });
    saveState(state);
    renderProfiles();
    showToast('Profile created');
  }

  function renderHistory() {
    historyList.innerHTML = '';
    if (state.watchHistory.length === 0) {
      historyList.innerHTML = '<p style="color:var(--color-text-muted);text-align:center;padding:var(--spacing-md);">No watch history yet.</p>';
      return;
    }
    state.watchHistory.forEach(h => {
      const item = document.createElement('div');
      item.className = 'history-item';
      item.innerHTML = `
        <img src="${h.thumbnail}" alt="" width="48" height="32" style="border-radius:var(--radius-md);">
        <div style="flex:1;">
          <div style="font-weight:600;">${escapeHtml(h.title)}</div>
          <div style="font-size:0.85rem;color:var(--color-text-muted);">${escapeHtml(h.channel)}</div>
        </div>
      `;
      historyList.appendChild(item);
    });
  }

  function renderBlocked() {
    blockedList.innerHTML = '';
    const allBlocked = [...new Set([...state.blocked.videos, ...state.blocked.channels])];
    if (allBlocked.length === 0) {
      blockedList.innerHTML = '<p style="color:var(--color-text-muted);text-align:center;padding:var(--spacing-md);">Nothing blocked.</p>';
      return;
    }
    allBlocked.forEach(id => {
      const item = document.createElement('div');
      item.className = 'blocked-item';
      item.innerHTML = `
        <span>${escapeHtml(id)}</span>
        <button class="btn btn-outline btn-sm" onclick="app.unblock('${escapeHtml(id)}')">Unblock</button>
      `;
      blockedList.appendChild(item);
    });
  }

  window.app.unblock = function(id) {
    state.blocked.videos = state.blocked.videos.filter(v => v !== id);
    state.blocked.channels = state.blocked.channels.filter(c => c !== id);
    saveState(state);
    renderBlocked();
    renderHome();
    showToast('Unblocked');
  };

  function renderBlockedBadge() {
    const count = state.blocked.videos.length + state.blocked.channels.length;
    notificationBadge.textContent = count;
    notificationBadge.style.display = count > 0 ? 'flex' : 'none';
  }

  // ------------------------------------------------------------------
  // Profile UI
  // ------------------------------------------------------------------
  function updateProfileUI() {
    const profile = getActiveProfile();
    if (profile) {
      profileAvatar.textContent = profile.avatar;
      profileAvatar.title = profile.name;
      profileSwitcher.setAttribute('aria-label', `Switch profile: ${profile.name}`);
    }
  }

  function getActiveProfile() {
    return state.profiles.find(p => p.id === state.activeProfileId);
  }

  // ------------------------------------------------------------------
  // Screen time
  // ------------------------------------------------------------------
  function resetScreenTimeIfNewDay() {
    const today = new Date().toDateString();
    if (state.settings.lastScreenTimeDate !== today) {
      state.settings.screenTimeUsed = 0;
      state.settings.lastScreenTimeDate = today;
      saveState(state);
    }
  }

  function startScreenTimeTracking() {
    screenTimeStart = Date.now();
    screenTimeTimer = setInterval(() => {
      if (document.hidden) return;
      const now = Date.now();
      const elapsed = Math.floor((now - screenTimeStart) / 1000);
      state.settings.screenTimeUsed = Math.floor((state.settings.screenTimeUsed || 0) + elapsed / 60);
      screenTimeStart = now;
      saveState(state);
      checkTimeUp();
    }, 10000);
  }

  function checkTimeUp() {
    const limit = state.settings.screenTimeLimit;
    if (limit > 0 && state.settings.screenTimeUsed >= limit) {
      showTimeUp();
      return true;
    }
    return false;
  }

  function showTimeUp() {
    clearInterval(screenTimeTimer);
    timeUpTimer.textContent = `You used ${state.settings.screenTimeUsed} minutes today.`;
    timeUpOverlay.style.display = 'flex';
  }

  function setupTimeUp() {
    // handled by btnTimeUpOk
  }

  // ------------------------------------------------------------------
  // Global / toast
  // ------------------------------------------------------------------
  function setupGlobal() {
    toastClose.addEventListener('click', () => {
      toast.classList.remove('visible');
    });
  }

  function showToast(msg) {
    toastMessage.textContent = msg;
    toast.classList.add('visible');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => toast.classList.remove('visible'), 3000);
  }

  // ------------------------------------------------------------------
  // Start
  // ------------------------------------------------------------------
  init();

})();