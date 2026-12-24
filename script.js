
const scenes = document.querySelectorAll(".scene");

const soundtrack = document.getElementById("soundtrack");
const startBtn = document.getElementById("start-btn");
const continueBtn = document.getElementById("continue-btn");
const exitBtn = document.getElementById("exit-btn");
const soundBtn = document.getElementById("sound-btn");

// Change scene
function showScene(sceneNumber) {
  scenes.forEach(scene => {
    scene.classList.remove("active");
  });

  const nextScene = document.getElementById(
    `scene-${sceneNumber}`
  );

  nextScene.classList.add("active");

  animateText(nextScene);
}

// Update sound button
function updateSoundButton() {
  const isMuted = soundtrack.muted;

  soundBtn.textContent = isMuted
    ? "SOUND OFF"
    : "SOUND ON";

  soundBtn.setAttribute("aria-pressed", String(isMuted));

  soundBtn.setAttribute(
    "aria-label",
    isMuted ? "Unmute sound" : "Mute sound"
  );
}

// START
startBtn.addEventListener("click", () => {
  soundtrack.currentTime = 0;
  soundtrack.muted = false;
  soundtrack.volume = 0.5;

  soundtrack.play().catch(error => {
    console.warn("Audio playback failed:", error);
  });

  updateSoundButton();
  soundBtn.hidden = false;

  showScene(2);
});

// CONTINUE
continueBtn.addEventListener("click", () => {
  showScene(3);
});

// EXIT
exitBtn.addEventListener("click", () => {
  soundtrack.pause();
  soundtrack.currentTime = 0;

  soundBtn.hidden = true;

  showScene(1);
});

// MUTE / UNMUTE
soundBtn.addEventListener("click", () => {
  soundtrack.muted = !soundtrack.muted;

  if (!soundtrack.muted && soundtrack.paused) {
    soundtrack.play().catch(console.warn);
  }

  updateSoundButton();
});

// =========================
// TYPEWRITER ANIMATION
// =========================

let typingTimers = [];

function animateText(scene) {

  // Cancel previous animations
  typingTimers.forEach(clearTimeout);
  typingTimers = [];

  const texts = scene.querySelectorAll(".typewriter");
  const dots = scene.querySelectorAll(".dialog-dots");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const speed = reducedMotion ? 0 : 180;

  let delay = 0;

  dots.forEach(dot => {
    dot.classList.remove("ready");
  });

  texts.forEach(element => {

    // Preserve original text
    if (!element.dataset.originalText) {
      element.dataset.originalText =
        element.textContent.trim();
    }

    const words = element.dataset.originalText.split(/\s+/);

    element.textContent = "";

    words.forEach((word, index) => {

      const span = document.createElement("span");

      span.className = "word";
      span.textContent = word;

      element.appendChild(span);

      if (index < words.length - 1) {
        element.appendChild(
          document.createTextNode(" ")
        );
      }

      const timer = setTimeout(() => {
        span.classList.add("visible");
      }, delay);

      typingTimers.push(timer);

      delay += speed;

    });

    delay += reducedMotion ? 0 : 400;

  });

  // Show ellipsis when text is complete
  const finalTimer = setTimeout(() => {

    dots.forEach(dot => {
      dot.classList.add("ready");
    });

  }, delay);

  typingTimers.push(finalTimer);
}

// Animate first scene on page load
animateText(document.getElementById("scene-1"));
