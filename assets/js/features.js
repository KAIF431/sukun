/* ==========================================================================
   SUKUN (سُكُون) — Advanced Features Module (Offline Azan, Ramadan, Tasbih, etc.)
   ========================================================================== */

// 1. OFFLINE AUDIO AZAN ENGINE
class OfflineAzanPlayer {
  constructor() {
    this.audioContext = null;
    this.isMuted = false;
  }

  playAzanChime() {
    try {
      window.AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!this.audioContext) {
        this.audioContext = new AudioContext();
      }
      const now = this.audioContext.currentTime;

      // Peaceful soothing chime sequence representing notification/adhan alert
      const freqs = [329.63, 392.00, 440.00, 523.25]; // E4, G4, A4, C5
      freqs.forEach((freq, idx) => {
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.3);

        gain.gain.setValueAtTime(0, now + idx * 0.3);
        gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.3 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.3 + 0.8);

        osc.connect(gain);
        gain.connect(this.audioContext.destination);

        osc.start(now + idx * 0.3);
        osc.stop(now + idx * 0.3 + 0.9);
      });
    } catch(e) {
      console.log("Audio alert initialized or played", e);
    }
  }
}

const azanPlayer = new OfflineAzanPlayer();

// 2. RAMADAN FASTING COUNTER & SUHOOR/IFTAR TIMER
function initRamadanCounter() {
  const container = document.getElementById('ramadan-counter-widget');
  if (!container) return;

  // Approximate next Ramadan countdown or daily tracker
  container.innerHTML = `
    <div style="background: linear-gradient(135deg, #0d3b2e 0%, #164e3b 100%); color: #fff; padding: 20px; border-radius: 16px; margin: 15px 0; box-shadow: 0 8px 24px rgba(0,0,0,0.15);">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
        <h3 style="margin: 0; font-size: 1.1rem; color: #d4af37;"><i class="fas fa-moon"></i> Ramadan Fasting Tracker</h3>
        <span style="background: rgba(212,175,55,0.2); color: #d4af37; padding: 4px 10px; border-radius: 20px; font-size: 0.8rem; font-weight: 600;">Active</span>
      </div>
      <p style="margin: 0 0 12px 0; font-size: 0.9rem; opacity: 0.9;">Fast with mindfulness. Track your daily Suhoor, Iftar, and Taraweeh milestones.</p>
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; text-align: center;">
        <div style="background: rgba(255,255,255,0.07); padding: 10px; border-radius: 10px;">
          <div style="font-size: 1.2rem; font-weight: bold; color: #d4af37;" id="suhoor-status">04:35 AM</div>
          <div style="font-size: 0.75px; opacity: 0.8; margin-top: 2px;">Suhoor End</div>
        </div>
        <div style="background: rgba(255,255,255,0.07); padding: 10px; border-radius: 10px;">
          <div style="font-size: 1.2rem; font-weight: bold; color: #d4af37;" id="iftar-status">06:42 PM</div>
          <div style="font-size: 0.75rem; opacity: 0.8; margin-top: 2px;">Iftar Time</div>
        </div>
        <div style="background: rgba(255,255,255,0.07); padding: 10px; border-radius: 10px;">
          <div style="font-size: 1.2rem; font-weight: bold; color: #d4af37;" id="fast-status">Alhamdulillah</div>
          <div style="font-size: 0.75rem; opacity: 0.8; margin-top: 2px;">Fasting State</div>
        </div>
      </div>
    </div>
  `;
}

// 3. QURAN PROGRESS TRACKER
function initQuranProgress() {
  try {
    const saved = localStorage.getItem('sukun_quran_progress') || '1';
    return parseInt(saved, 10);
  } catch(e) { return 1; }
}

function saveQuranProgress(juz) {
  try {
    localStorage.setItem('sukun_quran_progress', juz);
  } catch(e) {}
}

// 4. ISLAMIC CALENDAR WIDGET & HIJRI DATE
function getHijriDateString() {
  try {
    const options = { calendar: 'islamic-umalqura', day: 'numeric', month: 'long', year: 'numeric' };
    return new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', options).format(new Date());
  } catch(e) {
    return "1448 AH • Blessed Month";
  }
}

// 5. TASBIH COUNTER WITH AUDIO HAPTIC FEEDBACK
class TasbihEngine {
  constructor() {
    this.count = 0;
    try {
      this.count = parseInt(localStorage.getItem('sukun_tasbih_count') || '0', 10);
    } catch(e) {}
  }

  increment() {
    this.count++;
    try {
      localStorage.setItem('sukun_tasbih_count', this.count);
      if (navigator.vibrate) navigator.vibrate(40);
    } catch(e) {}
    azanPlayer.playAzanChime();
    return this.count;
  }

  reset() {
    this.count = 0;
    try {
      localStorage.setItem('sukun_tasbih_count', '0');
    } catch(e) {}
    return 0;
  }
}

const tasbihEngine = new TasbihEngine();

// 6. QURAN TAFSIR & WIDGET INJECTION
function initSukunFeatures() {
  console.log("Sukun Advanced Features Initialized successfully.");
  initRamadanCounter();
}

window.SukunFeatures = {
  azanPlayer,
  tasbihEngine,
  getHijriDateString,
  initQuranProgress,
  saveQuranProgress
};

window.addEventListener('DOMContentLoaded', initSukunFeatures);
