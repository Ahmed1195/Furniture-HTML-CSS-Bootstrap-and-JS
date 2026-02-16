let images = document.querySelectorAll(".slider-container  img");
let span = document.getElementById("indicators");
let slideNumber = document.querySelector(".slide-number");
let previous = document.querySelector(".fa-angle-left");
let next = document.querySelector(".fa-angle-right");

imagesCount = images.length;
let currentSlide = 0;

let ul = document.createElement("ul");
ul.classList = "links";

for (i = 0; i < imagesCount; i++) {
  let li = document.createElement("li");
  li.setAttribute("data-index", i);
  li.innerHTML = `${i + 1}`;
  ul.appendChild(li);
}
span.appendChild(ul);

localItem = localStorage.getItem("slide");
if (localItem !== null) {
  currentSlide = localItem;
  slideNumber.innerHTML = `Slide ${currentSlide + 1} From ${imagesCount}`;
  images.forEach((img) => {
    img.classList.remove("active");
  });
  images[currentSlide].classList.add("active");
}

let linksli = document.querySelectorAll(".links li");
for (i = 0; i < linksli.length; i++) {
  linksli[i].onclick = function () {
    currentSlide = parseInt(this.getAttribute("data-index"));
    localStorage.setItem("slide", parseInt(this.getAttribute("data-index")));
    checker();
  };
}
checker();
previous.onclick = previousSlide;
next.onclick = nextSlide;

function nextSlide() {
  if (next.classList.contains("disabled")) {
    return false;
  } else {
    currentSlide++;
    localStorage.setItem("slide", currentSlide);
    checker();
  }
}

function previousSlide() {
  if (previous.classList.contains("disabled")) {
    return false;
  } else {
    currentSlide--;
    localStorage.setItem("slide", currentSlide);
    checker();
  }
}

function checker() {
  slideNumber.innerHTML = `Slide ${currentSlide + 1} From ${imagesCount}`;
  removeActiveClass();
  images[currentSlide].classList.add("active");
  linksli[currentSlide].classList.add("active");

  if (currentSlide == 0) {
    previous.classList.add("disabled");
  } else {
    previous.classList.remove("disabled");
  }
  if (currentSlide == imagesCount - 1) {
    next.classList.add("disabled");
  } else {
    next.classList.remove("disabled");
  }
}

function removeActiveClass() {
  images.forEach((img) => {
    img.classList.remove("active");
  });

  linksli.forEach((li) => {
    li.classList.remove("active");
  });
}

let sectionLinks = document.querySelectorAll(".navbar ul li a ");
sectionLinks.forEach((section) => {
  section.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(e.target.dataset.section).scrollIntoView({
      behavior: "smooth",
    });
  });
});
