// Modal functionality
const modal = document.getElementById("messageModal");
const btn = document.getElementById("showMessageBtn");
const span = document.getElementsByClassName("close")[0];

btn.onclick = function() {
  modal.style.display = "block";
  launchConfetti();
}

span.onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

// Simple confetti
function launchConfetti() {
  const confettiScript = document.createElement('script');
  confettiScript.src = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js";
  document.body.appendChild(confettiScript);
  confettiScript.onload = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
}
