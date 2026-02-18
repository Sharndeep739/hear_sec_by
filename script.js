  const wrapper = document.querySelector(".slider-wrapper");
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");

  let currentIndex = 0;
  const intervalTime = 3000;

  // Clone first slide and add to end
  const firstClone = slides[0].cloneNode(true);
  wrapper.appendChild(firstClone);

  function updateDots(index) {
    dots.forEach(dot => dot.classList.remove("active"));
    dots[index % dots.length].classList.add("active");
  }

  function nextSlide() {
    currentIndex++;
    wrapper.style.transition = "transform 0.6s ease-in-out";
    wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;

    updateDots(currentIndex);

    // If last clone reached → reset instantly
    if (currentIndex === slides.length) {
      setTimeout(() => {
        wrapper.style.transition = "none";
        currentIndex = 0;
        wrapper.style.transform = `translateX(0%)`;
      }, 600);
    }
  }

  setInterval(nextSlide, intervalTime);

  // Dot click
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentIndex = index;
      wrapper.style.transition = "transform 0.6s ease-in-out";
      wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
      updateDots(currentIndex);
    });
  });