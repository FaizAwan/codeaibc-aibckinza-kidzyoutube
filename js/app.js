/**
 * Kids YouTube Thumbnail Generator
 * Client-side thumbnail generation with SVG/Canvas rendering
 */

(function() {
  'use strict';

  // DOM Elements
  const form = document.getElementById('thumbnail-form');
  const topicInput = document.getElementById('topic');
  const titleInput = document.getElementById('title');
  const topicError = document.getElementById('topic-error');
  const titleError = document.getElementById('title-error');
  const canvas = document.getElementById('preview-canvas');
  const ctx = canvas.getContext('2d');
  const loadingOverlay = document.getElementById('loading-overlay');
  const previewStatus = document.getElementById('preview-status');
  const btnRegenerate = document.getElementById('btn-regenerate');
  const btnReset = document.getElementById('btn-reset');
  const btnDownloadPng = document.getElementById('btn-download-png');
  const btnDownloadJpg = document.getElementById('btn-download-jpg');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const toastClose = document.getElementById('toast-close');
  const rememberCheckbox = document.getElementById('remember-prefs');

  // State
  let isGenerating = false;
  let currentTopic = '';
  let currentTitle = '';

  // Initialize
  function init() {
    loadPreferences();
    setupEventListeners();
    generateThumbnail();
  }

  // Load saved preferences from localStorage
  function loadPreferences() {
    try {
      const saved = localStorage.getItem('kidsthumb_prefs');
      if (saved) {
        const prefs = JSON.parse(saved);
        if (prefs.topic) {
          topicInput.value = prefs.topic;
          currentTopic = prefs.topic;
        }
        if (prefs.title) {
          titleInput.value = prefs.title;
          currentTitle = prefs.title;
        }
        if (prefs.remember !== undefined) {
          rememberCheckbox.checked = prefs.remember;
        }
      }
    } catch (e) {
      console.warn('Failed to load preferences:', e);
    }
  }

  // Save preferences to localStorage
  function savePreferences() {
    if (!rememberCheckbox.checked) return;
    try {
      const prefs = {
        topic: topicInput.value.trim(),
        title: titleInput.value.trim(),
        remember: true,
        updatedAt: Date.now()
      };
      localStorage.setItem('kidsthumb_prefs', JSON.stringify(prefs));
    } catch (e) {
      console.warn('Failed to save preferences:', e);
    }
  }

  // Setup event listeners
  function setupEventListeners() {
    form.addEventListener('submit', handleSubmit);
    topicInput.addEventListener('input', debounce(handleInputChange, 300));
    titleInput.addEventListener('input', debounce(handleInputChange, 300));
    btnRegenerate.addEventListener('click', generateThumbnail);
    btnReset.addEventListener('click', handleReset);
    btnDownloadPng.addEventListener('click', () => downloadThumbnail('png'));
    btnDownloadJpg.addEventListener('click', () => downloadThumbnail('jpg'));
    toastClose.addEventListener('click', hideToast);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validateForm()) {
      generateThumbnail();
    }
  }

  function handleInputChange() {
    clearErrors();
    generateThumbnail();
  }

  function handleReset() {
    topicInput.value = '';
    titleInput.value = '';
    currentTopic = '';
    currentTitle = '';
    clearErrors();
    generateThumbnail();
    topicInput.focus();
  }

  // Form validation
  function validateForm() {
    clearErrors();
    let isValid = true;

    const topic = topicInput.value.trim();
    const title = titleInput.value.trim();

    if (!topic) {
      showError(topicInput, topicError, 'Please enter a video topic.');
      isValid = false;
    } else if (topic.length < 2) {
      showError(topicInput, topicError, 'Topic must be at least 2 characters.');
      isValid = false;
    }

    if (!title) {
      showError(titleInput, titleError, 'Please enter a video title.');
      isValid = false;
    } else if (title.length < 5) {
      showError(titleInput, titleError, 'Title must be at least 5 characters.');
      isValid = false;
    }

    return isValid;
  }

  function showError(input, errorElement, message) {
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
    errorElement.textContent = message;
  }

  function clearErrors() {
    topicInput.classList.remove('error');
    titleInput.classList.remove('error');
    topicInput.removeAttribute('aria-invalid');
    titleInput.removeAttribute('aria-invalid');
    topicError.textContent = '';
    titleError.textContent = '';
  }

  // Generate thumbnail
  async function generateThumbnail() {
    if (isGenerating) return;

    const topic = topicInput.value.trim();
    const title = titleInput.value.trim();

    if (!topic || !title) {
      // Draw empty state
      drawEmptyState();
      return;
    }

    isGenerating = true;
    setLoading(true);
    previewStatus.textContent = 'Generating...';
    previewStatus.style.color = 'var(--color-primary)';

    // Small delay to show loading state
    await new Promise(resolve => setTimeout(resolve, 400));

    try {
      currentTopic = topic;
      currentTitle = title;
      savePreferences();
      renderThumbnail(topic, title);
      previewStatus.textContent = 'Ready';
      previewStatus.style.color = 'var(--color-text-muted)';
    } catch (err) {
      console.error('Generation failed:', err);
      previewStatus.textContent = 'Error';
      previewStatus.style.color = 'var(--color-error)';
      drawErrorState();
    } finally {
      isGenerating = false;
      setLoading(false);
    }
  }

  function setLoading(loading) {
    if (loading) {
      loadingOverlay.classList.add('visible');
      btnRegenerate.disabled = true;
      btnDownloadPng.disabled = true;
      btnDownloadJpg.disabled = true;
    } else {
      loadingOverlay.classList.remove('visible');
      btnRegenerate.disabled = false;
      btnDownloadPng.disabled = false;
      btnDownloadJpg.disabled = false;
    }
  }

  // Render the thumbnail to canvas
  function renderThumbnail(topic, title) {
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw background
    drawBackground();

    // Draw magical elements
    drawClouds();
    drawRainbow();
    drawTreehouse();
    drawConfetti();
    drawSparkles();
    drawRibbons();

    // Draw title (upper third)
    drawTitle(title);

    // Draw characters (center)
    drawChildren(topic);
    drawSidekick();

    // Draw foreground elements (topic interaction)
    drawTopicElement(topic);
  }

  function drawEmptyState() {
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Enter a topic and title to generate your thumbnail', width / 2, height / 2);
    previewStatus.textContent = 'Waiting for input';
    previewStatus.style.color = 'var(--color-text-muted)';
  }

  function drawErrorState() {
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#fee2e2';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Something went wrong. Please try again.', width / 2, height / 2);
  }

  // Background - magical sunlit playground
  function drawBackground() {
    const width = canvas.width;
    const height = canvas.height;

    // Sky gradient
    const skyGradient = ctx.createLinearGradient(0, 0, 0, height * 0.6);
    skyGradient.addColorStop(0, '#4fc3f7');
    skyGradient.addColorStop(0.5, '#81d4fa');
    skyGradient.addColorStop(1, '#b2ebf2');
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, width, height * 0.6);

    // Ground
    const groundGradient = ctx.createLinearGradient(0, height * 0.6, 0, height);
    groundGradient.addColorStop(0, '#81c784');
    groundGradient.addColorStop(1, '#66bb6a');
    ctx.fillStyle = groundGradient;
    ctx.fillRect(0, height * 0.6, width, height * 0.4);

    // Sun
    ctx.fillStyle = '#fff176';
    ctx.beginPath();
    ctx.arc(width * 0.85, height * 0.15, width * 0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'rgba(255, 241, 118, 0.6)';
    ctx.shadowBlur = 30;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // Clouds
  function drawClouds() {
    const width = canvas.width;
    const height = canvas.height;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    const cloudPositions = [
      { x: width * 0.15, y: height * 0.2, r: width * 0.05 },
      { x: width * 0.25, y: height * 0.18, r: width * 0.04 },
      { x: width * 0.7, y: height * 0.22, r: width * 0.05 },
      { x: width * 0.8, y: height * 0.2, r: width * 0.04 },
      { x: width * 0.45, y: height * 0.25, r: width * 0.045 }
    ];
    cloudPositions.forEach(pos => {
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pos.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(pos.x + pos.r * 0.7, pos.y, pos.r * 0.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(pos.x - pos.r * 0.7, pos.y, pos.r * 0.8, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Rainbow
  function drawRainbow() {
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width * 0.75;
    const centerY = height * 0.85;
    const colors = ['#ff6b6b', '#ffd93d', '#6bcf7f', '#4ecdc4', '#45b7d1', '#6a89cc'];
    ctx.lineCap = 'round';
    colors.forEach((color, i) => {
      ctx.beginPath();
      ctx.arc(centerX, centerY, width * 0.25 + i * 8, Math.PI, Math.PI * 2, false);
      ctx.strokeStyle = color;
      ctx.lineWidth = 12;
      ctx.stroke();
    });
  }

  // Treehouse
  function drawTreehouse() {
    const width = canvas.width;
    const height = canvas.height;
    const x = width * 0.15;
    const y = height * 0.55;
    const size = width * 0.12;

    // Tree trunk
    ctx.fillStyle = '#8d6e63';
    ctx.fillRect(x, y + size * 0.4, size * 0.25, size * 0.6);

    // Tree foliage
    ctx.fillStyle = '#4caf50';
    ctx.beginPath();
    ctx.arc(x + size * 0.125, y + size * 0.2, size * 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Treehouse platform
    ctx.fillStyle = '#d7ccc8';
    ctx.fillRect(x - size * 0.1, y + size * 0.35, size * 0.45, size * 0.08);

    // Treehouse roof
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.moveTo(x - size * 0.15, y + size * 0.35);
    ctx.lineTo(x + size * 0.35, y + size * 0.35);
    ctx.lineTo(x + size * 0.1, y + size * 0.25);
    ctx.fill();
  }

  // Confetti
  function drawConfetti() {
    const width = canvas.width;
    const height = canvas.height;
    const colors = ['#ff6b6b', '#ffe66d', '#4ecdc4', '#ff9ff3', '#54a0ff', '#5f27cd'];
    for (let i = 0; i < 30; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height * 0.7;
      const size = Math.random() * 6 + 2;
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      ctx.fillRect(x, y, size, size);
    }
  }

  // Sparkles
  function drawSparkles() {
    const width = canvas.width;
    const height = canvas.height;
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height * 0.8;
      const size = Math.random() * 4 + 1;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Ribbons
  function drawRibbons() {
    const width = canvas.width;
    const height = canvas.height;
    const colors = ['#ff6b6b', '#ffe66d', '#4ecdc4'];
    colors.forEach((color, i) => {
      ctx.beginPath();
      ctx.moveTo(width * 0.5, height * 0.5);
      ctx.bezierCurveTo(
        width * (0.3 + i * 0.1),
        height * (0.4 + i * 0.05),
        width * (0.7 - i * 0.1),
        height * (0.6 - i * 0.05),
        width * 0.5,
        height * 0.7
      );
      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      ctx.stroke();
    });
  }

  // Title text - bold, chunky, 3D style
  function drawTitle(title) {
    const width = canvas.width;
    const height = canvas.height;
    const y = height * 0.18;

    // Drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.font = 'bold 110px Baloo 2, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, width / 2 + 8, y + 8);

    // Yellow fill
    ctx.fillStyle = '#ffe66d';
    ctx.fillText(title, width / 2, y);

    // Cyan outline
    ctx.strokeStyle = '#4ecdc4';
    ctx.lineWidth = 10;
    ctx.strokeText(title, width / 2, y);

    // White outline
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.strokeText(title, width / 2, y);
  }

  // Draw children (boy and girl)
  function drawChildren(topic) {
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width * 0.4;
    const centerY = height * 0.55;
    const scale = width * 0.0012;

    // Girl (left)
    drawChild(centerX - width * 0.08, centerY, scale, '#ff6b6b', true);
    // Boy (right)
    drawChild(centerX + width * 0.08, centerY, scale, '#4ecdc4', false);

    // Topic label near children
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px Baloo 2, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 8;
    ctx.fillText(topic, width / 2, centerY + height * 0.25);
    ctx.shadowBlur = 0;
  }

  function drawChild(x, y, scale, hoodieColor, isGirl) {
    // Body
    ctx.fillStyle = hoodieColor;
    ctx.beginPath();
    ctx.arc(x, y + 20 * scale * 100, 35 * scale * 100, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = '#ffe0b2';
    ctx.beginPath();
    ctx.arc(x, y - 10 * scale * 100, 28 * scale * 100, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = isGirl ? '#ffab91' : '#5d4037';
    ctx.beginPath();
    ctx.arc(x, y - 15 * scale * 100, 30 * scale * 100, 0, Math.PI);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x - 8 * scale * 100, y - 12 * scale * 100, 6 * scale * 100, 0, Math.PI * 2);
    ctx.arc(x + 8 * scale * 100, y - 12 * scale * 100, 6 * scale * 100, 0, Math.PI * 2);
    ctx.fill();

    // Pupils
    ctx.fillStyle = '#37474f';
    ctx.beginPath();
    ctx.arc(x - 8 * scale * 100 + 2, y - 12 * scale * 100, 2.5 * scale * 100, 0, Math.PI * 2);
    ctx.arc(x + 8 * scale * 100 + 2, y - 12 * scale * 100, 2.5 * scale * 100, 0, Math.PI * 2);
    ctx.fill();

    // Smile
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 4 * scale * 100;
    ctx.beginPath();
    ctx.arc(x, y - 5 * scale * 100, 10 * scale * 100, 0, Math.PI);
    ctx.stroke();

    // Waving hand
    ctx.fillStyle = '#ffe0b2';
    ctx.beginPath();
    ctx.arc(x + (isGirl ? -25 : 25) * scale * 100, y + 15 * scale * 100, 12 * scale * 100, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sidekick animal (puppy)
  function drawSidekick() {
    const width = canvas.width;
    const height = canvas.height;
    const x = width * 0.62;
    const y = height * 0.58;
    const scale = width * 0.001;

    // Body
    ctx.fillStyle = '#ffcc80';
    ctx.beginPath();
    ctx.arc(x, y, 30 * scale * 100, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.arc(x, y - 25 * scale * 100, 25 * scale * 100, 0, Math.PI * 2);
    ctx.fill();

    // Ears
    ctx.beginPath();
    ctx.arc(x - 15 * scale * 100, y - 28 * scale * 100, 12 * scale * 100, 0, Math.PI * 2);
    ctx.arc(x + 15 * scale * 100, y - 28 * scale * 100, 12 * scale * 100, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x - 7 * scale * 100, y - 27 * scale * 100, 5 * scale * 100, 0, Math.PI * 2);
    ctx.arc(x + 7 * scale * 100, y - 27 * scale * 100, 5 * scale * 100, 0, Math.PI * 2);
    ctx.fill();

    // Pupils
    ctx.fillStyle = '#37474f';
    ctx.beginPath();
    ctx.arc(x - 7 * scale * 100, y - 27 * scale * 100, 2 * scale * 100, 0, Math.PI * 2);
    ctx.arc(x + 7 * scale * 100, y - 27 * scale * 100, 2 * scale * 100, 0, Math.PI * 2);
    ctx.fill();

    // Amazed mouth
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 3 * scale * 100;
    ctx.beginPath();
    ctx.arc(x, y - 22 * scale * 100, 6 * scale * 100, 0, Math.PI);
    ctx.stroke();
  }

  // Topic element (giant toy, etc.)
  function drawTopicElement(topic) {
    const width = canvas.width;
    const height = canvas.height;
    const x = width * 0.75;
    const y = height * 0.5;

    // Glowing orb representing the topic
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, 60);
    gradient.addColorStop(0, '#ffe66d');
    gradient.addColorStop(0.5, '#ffd93d');
    gradient.addColorStop(1, 'rgba(255, 217, 61, 0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, 60, 0, Math.PI * 2);
    ctx.fill();

    // Topic icon (star)
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = (Math.PI / 2) + (i * 4 * Math.PI) / 5;
      const x1 = x + Math.cos(angle) * 20;
      const y1 = y + Math.sin(angle) * 20;
      const angle2 = (Math.PI / 2) + ((i + 0.5) * 4 * Math.PI) / 5;
      const x2 = x + Math.cos(angle2) * 8;
      const y2 = y + Math.sin(angle2) * 8;
      if (i === 0) ctx.moveTo(x1, y1);
      else ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
    }
    ctx.closePath();
    ctx.fill();
  }

  // Download thumbnail
  async function downloadThumbnail(format) {
    if (isGenerating) return;

    const blob = await new Promise(resolve => canvas.toBlob(resolve, `image/${format}`, format === 'jpg' ? 0.92 : 1));
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const timestamp = new Date().toISOString().slice(0, 10);
    link.download = `kids-thumbnail-${timestamp}.${format}`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Thumbnail downloaded as ${format.toUpperCase()}`);
  }

  // Toast notifications
  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('visible');
    setTimeout(hideToast, 4000);
  }

  function hideToast() {
    toast.classList.remove('visible');
  }

  // Debounce utility
  function debounce(func, wait) {
    let timeout;
    return function(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  // Start
  init();
})();