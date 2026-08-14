document.addEventListener("DOMContentLoaded", () => {
  console.log("Transcosmos Front-end Test");
});

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetTab = button.dataset.tab;

    tabButtons.forEach((item) => {
      item.classList.remove("is-active");
    });

    tabPanels.forEach((panel) => {
      panel.classList.remove("is-active");
    });

    button.classList.add("is-active");

    const targetPanel = document.querySelector(
      `[data-panel="${targetTab}"]`
    );

    if (targetPanel) {
      targetPanel.classList.add("is-active");
    }
  });
});

const projectTrack = document.querySelector(".projects-track");
const projectSlides = document.querySelectorAll(".project-slide");

const previousButton = document.querySelector("#project-prev");
const nextButton = document.querySelector("#project-next");

const sliderDots = document.querySelectorAll(".slider-dot");

let currentSlide = 0;

function getSlidesPerView() {
  return window.innerWidth <= 767 ? 1 : 2;
}

function updateSlider() {
  const slidesPerView = getSlidesPerView();

  const slideWidth =
    projectSlides[0].getBoundingClientRect().width;

  const gap = 16;

  const moveAmount =
    currentSlide * (slideWidth + gap);

  projectTrack.style.transform =
    `translateX(-${moveAmount}px)`;

  sliderDots.forEach((dot, index) => {
    dot.classList.toggle(
      "is-active",
      index === currentSlide
    );
  });
}

nextButton.addEventListener("click", () => {
  const slidesPerView = getSlidesPerView();
  const maxSlide =
    projectSlides.length - slidesPerView;

  if (currentSlide < maxSlide) {
    currentSlide++;
  } else {
    currentSlide = 0;
  }

  updateSlider();
});

previousButton.addEventListener("click", () => {
  const slidesPerView = getSlidesPerView();
  const maxSlide =
    projectSlides.length - slidesPerView;

  if (currentSlide > 0) {
    currentSlide--;
  } else {
    currentSlide = maxSlide;
  }

  updateSlider();
});

window.addEventListener("resize", () => {
  currentSlide = 0;
  updateSlider();
});

updateSlider();