
const carousel = document.querySelector("#skillsCarousel");
const previousButton = document.querySelector("#prevBtn");
const nextButton = document.querySelector("#nextBtn");
const status = document.querySelector("#carouselStatus");

if (carousel && previousButton && nextButton) {
  const slides = Array.from(
    carousel.querySelectorAll(".skill-slide-card")
  );

  let activeIndex = 0;
  let scrollFrame = 0;

  if (slides.length > 0) {

    carousel.setAttribute("role", "region");
    carousel.setAttribute("aria-label", "Technical skills carousel");
    carousel.setAttribute("tabindex", "0");

    slides.forEach((slide, index) => {
      slide.setAttribute("role", "group");
      slide.setAttribute(
        "aria-label",
        `Skill ${index + 1} of ${slides.length}`
      );
    });

    const updateCarousel = () => {
      const carouselLeft =
        carousel.getBoundingClientRect().left +
        carousel.clientLeft;

      activeIndex = slides.reduce((closestIndex, slide, index) => {
        const distance = Math.abs(
          slide.getBoundingClientRect().left - carouselLeft
        );

        const closestDistance = Math.abs(
          slides[closestIndex].getBoundingClientRect().left -
          carouselLeft
        );

        return distance < closestDistance ? index : closestIndex;
      }, 0);

      slides.forEach((slide, index) => {
        slide.classList.toggle(
          "active-card",
          index === activeIndex
        );
      });

      const maxScroll =
        carousel.scrollWidth - carousel.clientWidth;

      previousButton.disabled = carousel.scrollLeft <= 5;
      nextButton.disabled = maxScroll - carousel.scrollLeft <= 5;

      if (status) {
        status.textContent =
          `Showing skill ${activeIndex + 1} of ${slides.length}`;
      }
    };

    const scrollBySlide = (direction) => {
      const gap =
        parseFloat(getComputedStyle(carousel).columnGap) || 0;

      const distance =
        slides[0].getBoundingClientRect().width + gap;

      carousel.scrollTo({
        left: carousel.scrollLeft + distance * direction,
        behavior: "smooth"
      });
    };

    previousButton.addEventListener("click", () => {
      scrollBySlide(-1);
    });

    nextButton.addEventListener("click", () => {
      scrollBySlide(1);
    });

    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollBySlide(1);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollBySlide(-1);
      }
    });

    carousel.addEventListener("scroll", () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(updateCarousel);
    });

    window.addEventListener("resize", updateCarousel);

    updateCarousel();
  }
}
