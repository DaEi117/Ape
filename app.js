const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const buttons = document.getElementById("buttons");

const slideImg = document.getElementById("slideImg");
const dotsEl = document.getElementById("dots");

let running = true;

// ✅ HIER trägst du deine Bild-Dateien ein (müssen im gleichen Ordner liegen)
const slides = [
  "IMG_01.JPEG",
  "IMG_02.JPEG",
  "IMG_03.JPEG",
  "IMG_04.JPEG",
  "IMG_05.JPEG",
  "IMG_06.JPG",
  "IMG_07.JPEG",
  "IMG_08.JPEG",
  "IMG_12.JPG",
  "IMG_13.JPEG",
  "IMG_14.JPG",
  "IMG_15.JPEG",
  "IMG_16.JPEG",
  "IMG_17.JPEG",
  "IMG_18.JPG",
  "IMG_19.JPG",
];

let slideIndex = 0;
let slideTimer = null;

// --- NO-Button flieht ---
function moveNoButton() {
  if (!running) return;

  const areaRect = buttons.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();

  const padding = 8;
  const maxX = areaRect.width - btnRect.width - padding;
  const maxY = areaRect.height - btnRect.height - padding;

  const safeMaxX = Math.max(padding, maxX);
  const safeMaxY = Math.max(padding, maxY);

  let x, y;
  let tries = 0;

  do {
    x = padding + Math.random() * (safeMaxX - padding);
    y = padding + Math.random() * (safeMaxY - padding);
    tries++;

    const noFuture = {
      left: areaRect.left + x,
      right: areaRect.left + x + btnRect.width,
      top: areaRect.top + y,
      bottom: areaRect.top + y + btnRect.height,
    };

    const overlap =
      !(noFuture.right < yesRect.left ||
        noFuture.left > yesRect.right ||
        noFuture.bottom < yesRect.top ||
        noFuture.top > yesRect.bottom);

    if (!overlap || tries > 10) break;
  } while (true);

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
}, { passive: false });

noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
});

moveNoButton();
const jitter = setInterval(moveNoButton, 350);

// --- Slideshow ---
function renderDots(active) {
  dotsEl.innerHTML = "";
  slides.forEach((_, i) => {
    const d = document.createElement("span");
    d.className = "dot" + (i === active ? " active" : "");
    dotsEl.appendChild(d);
  });
}

function showSlide(i) {
  slideIndex = ((i % slides.length) + slides.length) % slides.length;
  slideImg.src = slides[slideIndex];
  renderDots(slideIndex);
}

function startSlideshow() {
  if (!slides.length) return;

  showSlide(0);

  // Bilder alle X ms wechseln
  slideTimer = setInterval(() => {
    showSlide(slideIndex + 1);
  }, 3000); // <-- Geschwindigkeit (ms). z.B. 800 = 0,8s
}

// --- YES ---
yesBtn.addEventListener("click", () => {
  running = false;
  clearInterval(jitter);

  buttons.style.display = "none";
  result.classList.remove("hidden");

  startSlideshow();
});
