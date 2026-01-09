

let slides = document.querySelectorAll(".slide");
let finalpage = 0;

setInterval(() => {
  slides[finalpage].classList.remove("active");
  finalpage = (finalpage + 1) % slides.length;
  slides[finalpage].classList.add("active");
}, 3000); // change slide every 3 seconds
