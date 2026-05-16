
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 1500);
});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(125,249,255,.12), rgba(255,255,255,.03))`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.background = "rgba(255,255,255,.04)";
  });
});

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  document.querySelector(".hero-content").style.transform =
    `translateY(${scrollY * 0.2}px)`;
});
