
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

  document
    .getElementById(`scene-${sceneNumber}`)
    .classList.add("active");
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
