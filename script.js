const track = document.getElementById("carouselTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let index = 0;

function cardsPerView() {
  if (window.innerWidth <= 720) return 1;
  if (window.innerWidth <= 980) return 2;
  return 3;
}

function maxIndex() {
  return Math.max(0, track.children.length - cardsPerView());
}

function updateCarousel() {
  const gap = 16;
  const cardWidth = track.children[0].getBoundingClientRect().width;
  const offset = index * (cardWidth + gap);
  track.style.transform = `translateX(-${offset}px)`;
}

function goNext() {
  index = index >= maxIndex() ? 0 : index + 1;
  updateCarousel();
}

function goPrev() {
  index = index <= 0 ? maxIndex() : index - 1;
  updateCarousel();
}

nextBtn.addEventListener("click", goNext);
prevBtn.addEventListener("click", goPrev);

window.addEventListener("resize", () => {
  index = Math.min(index, maxIndex());
  updateCarousel();
});

setInterval(goNext, 5000);
