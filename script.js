let currentStep = 1;
const totalSteps = 5;

function nextStep() {
  document.getElementById(`step-${currentStep}`).classList.remove("active");
  currentStep++;
  document.getElementById(`step-${currentStep}`).classList.add("active");

  gsap.from(`#step-${currentStep}`, {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: "power3.out"
  });

  updateProgress();
  if (currentStep === 2) typingEffect();
}

function updateProgress() {
  document.getElementById("progress").style.width =
    ((currentStep - 1) / (totalSteps - 1)) * 100 + "%";
}

function typingEffect() {
  const text = "Some connections feel like destiny…";
  const el = document.getElementById("typing");
  let i = 0;
  el.textContent = "";

  const interval = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) clearInterval(interval);
  }, 70);
}

function openCard() {
  const card = document.querySelector(".gate-card");
  if (card.classList.contains("open")) return;

  card.classList.add("open");

  gsap.from(".heart", { scale: 0, duration: 0.8, ease: "back.out(1.7)" });
  gsap.from(".photo-frame", { scale: 0, delay: 0.6, duration: 1 });

  gsap.to(".inside-text", {
    opacity: 1,
    stagger: 0.8,
    delay: 1.6
  });

  gsap.to(".continue-btn", {
    opacity: 1,
    delay: 3.8
  });

  startPetals();
}

function startPetals() {
  const interval = setInterval(() => {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.textContent = "🌹";
    petal.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 7000);
  }, 400);

  setTimeout(() => clearInterval(interval), 7000);
}

function finalSurprise() {
  document.getElementById("step-4").classList.remove("active");
  document.getElementById("step-5").classList.add("active");

  gsap.from("#step-5", { opacity: 0, duration: 2 });
}

function lightCandles() {
  // Only light up candles and reveal message after click on cake
  document.querySelectorAll('.flame').forEach(f => f.classList.remove('hidden'));
  // hide the tap instruction after the cake is tapped
  const instr = document.querySelector('.tap-instruction');
  if (instr) instr.classList.add('hidden');
  setTimeout(() => {
    document.querySelector('.final-message').classList.remove('hidden');
  }, 0);
}
