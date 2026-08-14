document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. WAVEFORM GENERATOR & VOICE NOTE PLAYER
     ========================================================================== */
  const waveformEl = document.getElementById('waveform');
  const audioPlayBtn = document.getElementById('audioPlayBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const audioTimestamp = document.getElementById('audioTimestamp');

  // Pre-defined wave heights matching the visual aesthetic of voice notes
  const wavePattern = [
    3, 6, 8, 4, 10, 14, 18, 12, 16, 20, 15, 11, 7, 5, 8, 12, 16, 14, 10,
    6, 4, 8, 13, 17, 19, 15, 11, 8, 5, 3, 6, 9, 12, 8, 5, 3, 2, 2, 2, 2
  ];

  wavePattern.forEach((height, idx) => {
    const bar = document.createElement('div');
    bar.className = 'wave-bar';
    bar.style.height = `${height}px`;
    bar.style.animationDelay = `${(idx % 10) * 0.12}s`;
    waveformEl.appendChild(bar);
  });

  let isAudioPlaying = false;
  let audioSeconds = 32;
  let audioInterval = null;

  function toggleAudioNote() {
    isAudioPlaying = !isAudioPlaying;
    if (isAudioPlaying) {
      playIcon.classList.add('hidden');
      pauseIcon.classList.remove('hidden');
      waveformEl.classList.add('is-playing');

      audioInterval = setInterval(() => {
        if (audioSeconds > 0) {
          audioSeconds--;
          const mins = Math.floor(audioSeconds / 60);
          const secs = audioSeconds % 60;
          audioTimestamp.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        } else {
          resetAudioNote();
        }
      }, 1000);
    } else {
      pauseAudioNote();
    }
  }

  function pauseAudioNote() {
    isAudioPlaying = false;
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    waveformEl.classList.remove('is-playing');
    if (audioInterval) clearInterval(audioInterval);
  }

  function resetAudioNote() {
    pauseAudioNote();
    audioSeconds = 32;
    audioTimestamp.textContent = '0:32';
  }

  audioPlayBtn.addEventListener('click', toggleAudioNote);
  waveformEl.addEventListener('click', toggleAudioNote);

  /* ==========================================================================
     2. MUSIC PLAYER (IGOR & TRACKS)
     ========================================================================== */
  const musicPlayBtn = document.getElementById('musicPlayBtn');
  const musicPlayIcon = document.getElementById('musicPlayIcon');
  const musicPauseIcon = document.getElementById('musicPauseIcon');
  const musicProgressBg = document.getElementById('musicProgressBg');
  const musicProgressFill = document.getElementById('musicProgressFill');
  const musicTime = document.getElementById('musicTime');
  const prevTrackBtn = document.getElementById('prevTrackBtn');
  const nextTrackBtn = document.getElementById('nextTrackBtn');
  const trackTitle = document.querySelector('.track-title');
  const trackArtist = document.querySelector('.track-artist');
  const volumeBtn = document.getElementById('volumeBtn');

  const tracks = [
    { title: "IGOR'S THEME", artist: "Tyler, The Creator", duration: 200, current: 34 },
    { title: "EARFQUAKE", artist: "Tyler, The Creator", duration: 190, current: 12 },
    { title: "A BOY IS A GUN*", artist: "Tyler, The Creator", duration: 210, current: 45 }
  ];

  let currentTrackIdx = 0;
  let isMusicPlaying = true;
  let musicTimer = null;

  function updateTrackDisplay() {
    const track = tracks[currentTrackIdx];
    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;
    updateProgressUI();
  }

  function updateProgressUI() {
    const track = tracks[currentTrackIdx];
    const percentage = (track.current / track.duration) * 100;
    musicProgressFill.style.width = `${percentage}%`;

    const mins = Math.floor(track.current / 60);
    const secs = track.current % 60;
    musicTime.textContent = `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  function startMusicTimer() {
    if (musicTimer) clearInterval(musicTimer);
    musicTimer = setInterval(() => {
      if (isMusicPlaying) {
        const track = tracks[currentTrackIdx];
        if (track.current < track.duration) {
          track.current++;
          updateProgressUI();
        } else {
          track.current = 0;
          nextTrack();
        }
      }
    }, 1000);
  }

  function toggleMusic() {
    isMusicPlaying = !isMusicPlaying;
    if (isMusicPlaying) {
      musicPauseIcon.classList.remove('hidden');
      musicPlayIcon.classList.add('hidden');
      startMusicTimer();
    } else {
      musicPauseIcon.classList.add('hidden');
      musicPlayIcon.classList.remove('hidden');
      if (musicTimer) clearInterval(musicTimer);
    }
  }

  function nextTrack() {
    currentTrackIdx = (currentTrackIdx + 1) % tracks.length;
    updateTrackDisplay();
  }

  function prevTrack() {
    currentTrackIdx = (currentTrackIdx - 1 + tracks.length) % tracks.length;
    updateTrackDisplay();
  }

  musicPlayBtn.addEventListener('click', toggleMusic);
  nextTrackBtn.addEventListener('click', nextTrack);
  prevTrackBtn.addEventListener('click', prevTrack);

  musicProgressBg.addEventListener('click', (e) => {
    const rect = musicProgressBg.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const track = tracks[currentTrackIdx];
    track.current = Math.floor(ratio * track.duration);
    updateProgressUI();
  });

  let isMuted = false;
  volumeBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    volumeBtn.style.opacity = isMuted ? '0.4' : '1';
  });

  startMusicTimer();

  /* ==========================================================================
     3. "HOW I WORK" INTERACTIVE STEP TABS
     ========================================================================== */
  const stepTabs = document.querySelectorAll('.step-tab-btn');
  const processStepTitle = document.getElementById('processStepTitle');
  const processStepDesc = document.getElementById('processStepDesc');
  const processContent = document.getElementById('processContent');

  const stepsData = {
    1: {
      title: "01 Discovery Call",
      desc: "We will make a 30 minutes free consultation so that I can get to learn about your specific needs and come up with a plan."
    },
    2: {
      title: "02 Strategy & Concept",
      desc: "We define core product roadmaps, user journeys, information architecture, and wireframes to align on vision."
    },
    3: {
      title: "03 High-Fidelity UI",
      desc: "Crafting modern, accessible, pixel-perfect design systems, mockups, and interactive prototypes tailored for scale."
    },
    4: {
      title: "04 Delivery & Support",
      desc: "Seamless handoff to development with full specifications, clean documentation, and post-launch QA assistance."
    }
  };

  stepTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const stepNum = tab.dataset.step;
      if (!stepsData[stepNum]) return;

      // Update active button state
      stepTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Smooth content transition
      processContent.style.opacity = '0';
      processContent.style.transform = 'translateY(4px)';

      setTimeout(() => {
        processStepTitle.textContent = stepsData[stepNum].title;
        processStepDesc.textContent = stepsData[stepNum].desc;
        processContent.style.opacity = '1';
        processContent.style.transform = 'translateY(0)';
      }, 150);
    });
  });
});
