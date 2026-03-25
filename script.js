/* TYPING EFFECT */

const texts = [
  "Luxury Web Developer",
  "Black & Gold UI Specialist",
  "Premium Digital Architect",
];

let i = 0,
  j = 0,
  current = "",
  isDeleting = false;
const typing = document.querySelector(".typing");

function typeEffect() {
  current = texts[i];

  if (!isDeleting) {
    typing.textContent = current.substring(0, j++);
    if (j > current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typing.textContent = current.substring(0, j--);
    if (j < 0) {
      isDeleting = false;
      i = (i + 1) % texts.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

/* GOLD PARTICLES */

tsParticles.load("tsparticles", {
  particles: {
    number: { value: 60 },
    color: { value: "#d4af37" },
    links: {
      enable: true,
      color: "#d4af37",
      opacity: 0.3,
    },
    move: { speed: 1 },
    size: { value: 2 },
  },
});

/* 3D TILT */

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -(y - centerY) / 15;
    const rotateY = (x - centerX) / 15;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});
