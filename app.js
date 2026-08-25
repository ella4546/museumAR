(function () {
  'use strict';

  const pages = {
    landing: document.getElementById('page-landing'),
    scan: document.getElementById('page-scan'),
    detail: document.getElementById('page-detail'),
    error: document.getElementById('page-error'),
  };

  const arCard = document.getElementById('ar-info-card');
  const scanOverlay = document.querySelector('.scan-overlay');
  const aiResponse = document.getElementById('ai-response');
  const aiText = document.getElementById('ai-text');

  let scanTimer = null;
  let currentPage = 'landing';

  const AI_ANSWER =
    'Van Gogh painted The Starry Night during his stay at the Saint-Paul asylum in June 1889. ' +
    'Interestingly, he considered it a failure at the time — he was actually more proud of the wheat field paintings he made that same month. ' +
    'The swirling patterns in the sky may reflect his observations of turbulence in fluid dynamics, or simply the expressive style he developed during his most prolific period.';

  /* ── Navigation ── */
  function showPage(name) {
    Object.entries(pages).forEach(([key, el]) => {
      if (key === name) {
        el.classList.add('active');
        el.classList.remove('exit-left');
      } else if (key === currentPage) {
        el.classList.remove('active');
        el.classList.add('exit-left');
      } else {
        el.classList.remove('active', 'exit-left');
      }
    });
    currentPage = name;
  }

  function resetScan() {
    clearTimeout(scanTimer);
    arCard.classList.add('hidden');
    scanOverlay.style.display = '';
    aiResponse.classList.add('hidden');
    aiText.textContent = '';
  }

  function startScan(simulateFailure) {
    resetScan();
    showPage('scan');

    scanTimer = setTimeout(function () {
      scanOverlay.style.display = 'none';

      if (simulateFailure) {
        showPage('error');
        return;
      }

      arCard.classList.remove('hidden');
      // Re-trigger fade-in animation
      const content = arCard.querySelector('.ar-card-content');
      content.style.animation = 'none';
      content.offsetHeight; // reflow
      content.style.animation = '';
    }, 2500);
  }

  /* ── Event Listeners ── */
  document.getElementById('btn-start-scan').addEventListener('click', function () {
    // ~15% chance of simulated scan failure
    startScan(Math.random() < 0.15);
  });

  document.getElementById('btn-back-landing').addEventListener('click', function () {
    resetScan();
    showPage('landing');
  });

  document.getElementById('btn-view-detail').addEventListener('click', function () {
    showPage('detail');
  });

  document.getElementById('btn-back-scan').addEventListener('click', function () {
    showPage('scan');
  });

  document.getElementById('btn-retry').addEventListener('click', function () {
    startScan(false);
  });

  document.getElementById('btn-error-home').addEventListener('click', function () {
    resetScan();
    showPage('landing');
  });

  document.getElementById('btn-ask-ai').addEventListener('click', function () {
    const btn = this;
    btn.disabled = true;
    btn.innerHTML = '<span class="ai-icon">⏳</span> Thinking…';

    setTimeout(function () {
      aiText.textContent = AI_ANSWER;
      aiResponse.classList.remove('hidden');
      btn.innerHTML = '<span class="ai-icon">✨</span> Ask AI about this exhibit';
      btn.disabled = false;
    }, 1500);
  });
})();
