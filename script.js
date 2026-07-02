const slides = Array.from(document.querySelectorAll(".slide"));
const currentSlide = document.querySelector("#currentSlide");
const totalSlides = document.querySelector("#totalSlides");
const previousButton = document.querySelector('[data-action="prev"]');
const nextButton = document.querySelector('[data-action="next"]');

let activeIndex = 0;

function normalizeIndex(index) {
  return Math.min(Math.max(index, 0), slides.length - 1);
}

function showSlide(index, shouldUpdateHash = true) {
  activeIndex = normalizeIndex(index);

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === activeIndex);
  });

  currentSlide.textContent = String(activeIndex + 1).padStart(2, "0");

  if (shouldUpdateHash) {
    const slideNumber = String(activeIndex + 1).padStart(2, "0");
    history.replaceState(null, "", `#${slideNumber}`);
  }
}

function goNext() {
  showSlide(activeIndex + 1);
}

function goPrevious() {
  showSlide(activeIndex - 1);
}

function getInitialSlideIndex() {
  const hashNumber = Number(window.location.hash.replace("#", ""));
  return Number.isInteger(hashNumber) && hashNumber > 0 ? hashNumber - 1 : 0;
}

totalSlides.textContent = String(slides.length).padStart(2, "0");
previousButton.addEventListener("click", goPrevious);
nextButton.addEventListener("click", goNext);

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
    event.preventDefault();
    goNext();
  }

  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    goPrevious();
  }

  if (event.key.toLowerCase() === "f") {
    document.documentElement.requestFullscreen?.();
  }
});

window.addEventListener("hashchange", () => {
  showSlide(getInitialSlideIndex(), false);
});

showSlide(getInitialSlideIndex(), false);
