



const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

dropdownToggles.forEach(toggle => {
  toggle.addEventListener('click', function(e) {
    e.preventDefault(); // prevent jump
    const parent = this.parentElement;
    parent.classList.toggle('open');
  });
});


  //Category


// Trigger animation only when element is in viewport
const fadeElements = document.querySelectorAll('.fade-in-left');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

fadeElements.forEach(el => {
  observer.observe(el);
});

//Skin Condition
// Optional for future dynamic triggers or scroll reveals
document.addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector('.fade-in');
  section.classList.add('visible');
});

//Skin Type

  document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.skin-type-fade');
    cards.forEach((card, index) => {
      card.style.animationDelay = `${index * 0.2}s`;
    });
  });


document.addEventListener("DOMContentLoaded", function () {
    // Show the loader
    document.getElementById("loader").style.display = "block";

    // Hide loader once page has fully loaded
    window.addEventListener("load", function () {
        document.getElementById("loader").style.display = "none";
    });
});


// Wait until page is fully loaded
  window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");
    preloader.style.opacity = "0";
    setTimeout(() => {
      preloader.style.display = "none";
    }, 500); // Matches fade-out speed
  });