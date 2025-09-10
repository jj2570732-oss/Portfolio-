// Smooth scroll for internal links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});

// Scroll animation on sections

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(

  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

      }

    });

  },

  {

    threshold: 0.1

  }

);

sections.forEach(section => {

  section.classList.add("hidden");

  observer.observe(section);

});

