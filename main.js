//Activating Mobile Menu

const showMenu = (toggleId, navId) => {
  const toggle = document.getElementById(toggleId);

  const nav = document.getElementById(navId);

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }
};

showMenu("nav-toggle", "nav-menu");

//Toggling Menu by clicking in mobile menu links

const navLink = document.querySelectorAll(".nav-link");

function linkAction() {
  navLink.forEach((n) => n.classList.remove("active"));

  this.classList.add("active");

  const navMenu = document.getElementById("nav-menu");

  navMenu.classList.remove("show");
}

navLink.forEach((n) => n.addEventListener("click", linkAction));

// Changing Active Menu section while scrolling

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", scrollActive);

function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;

    const sectionTop = current.offsetTop - 50;

    const sectionId = current.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document
        .querySelector(".nav-menu a[href*=" + sectionId + "]")
        .classList.add("active");
    } else {
      document
        .querySelector(".nav-menu a[href*=" + sectionId + "]")
        .classList.remove("active");
    }
  });
}

// Scroll Reveal Settings

const sr = ScrollReveal({
  origin: "top",

  distance: "100px",

  duration: 2000,

  reset: true,

});

sr.reveal(".home-title", {});

sr.reveal(".tagline", { delay: 200,origin: "left"});

sr.reveal(".home-scroll", { delay: 200});

sr.reveal(".home-img", { origin: "right", delay: 300});

sr.reveal(".about-img", { delay: 200,duration: 1500 });

sr.reveal(".about-subtitle", { delay: 200,duration: 1500 });

sr.reveal(".about-profession", { delay: 220,duration: 1500 });

sr.reveal(".about-text", { delay: 250,duration: 1500 });

sr.reveal(".about-social-icon", { delay: 100, interval: 200 });

sr.reveal(".skills-subtitle", {});

sr.reveal(".skills-name", { distance: "20px",interval: 100 });

sr.reveal(".skills-img", { delay: 200 });

sr.reveal(".blog-card", { interval: 200, duration: 1000 });

sr.reveal(".webproject", { interval: 200, duration: 1000 });

sr.reveal(".portfolio-img", { interval: 200, delay: 100, origin: "bottom",duration: 1000 });

sr.reveal(".contact-subtitle", {origin: "left", reset: false, delay: 400, duration: 3000 });

sr.reveal(".contact-text", { interval: 200, origin: "left", reset: false,delay: 400, duration: 2000 });

sr.reveal(".contact-input", { delay: 400, origin: "left", reset: false, duration: 2000 });

sr.reveal(".contact-button", { delay: 500, origin: "right", reset: false, duration: 2000 });

document.addEventListener("DOMContentLoaded", function () {
  alert(
    "Welcome to the personal Portfolio website of S.D.Nil. Feel free to DM."
  );
});
  function sendMail() {
  let params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
  };

  emailjs
    .send("service_yihlc4z", "template_xcs0hk8", params)
    .then(
      function () {
        alert("Sent Email!");
      },
      function (error) {
        alert("Failed to send email: " + error.text);
      }
    );
  }
