// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {

  const isOpen = navigation.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "×" : "☰";

});

navigation.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navigation.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation");

    menuToggle.textContent = "☰";

  });

});


// PORTFOLIO CATEGORY FILTERS

const filterButtons = document.querySelectorAll(".filter");

const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const selected = button.dataset.filter;

    workCards.forEach(card => {

      card.hidden =
        selected !== "all" &&
        card.dataset.category !== selected;

    });

  });

});


// SCROLL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          currentObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}


// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();
