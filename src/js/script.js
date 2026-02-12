// let fixdesktop = document.getElementById("fixdesktop");
// window.addEventListener("scroll", function () {
//   if (window.scrollY > 60) {
//     fixdesktop.classList.add("desktopfix");
//   } else {
//     fixdesktop.classList.remove("desktopfix");
//   }
// });
// let fixmobil = document.getElementById("fixmobil");
// window.addEventListener("scroll", function () {
//   if (window.scrollY > 60) {
//     fixmobil.classList.add("mobilfix");
//   } else {
//     fixmobil.classList.remove("mobilfix");
//   }
// });

let fixdesktop = document.getElementById("fixdesktop");
let desktopnav = document.getElementById("desktopnav");

window.addEventListener("scroll", function () {
  if (window.scrollY > 10) {
    fixdesktop.classList.add("desktopfix");
    desktopnav.classList.remove("py-10", "px-4");
    desktopnav.classList.add("py-5", "px-5");
  } else {
    fixdesktop.classList.remove("desktopfix");
    desktopnav.classList.remove("py-5", "px-5");
    desktopnav.classList.add("py-10", "px-4");
  }
});

let fixmobil = document.getElementById("fixmobil");
let mobilnav = document.getElementById("mobilnav");

window.addEventListener("scroll", function () {
  if (window.scrollY > 10) {
    fixmobil.classList.add("mobilfix");
    mobilnav.classList.remove("py-10", "px-4");
    mobilnav.classList.add("py-5", "px-5");
  } else {
    fixmobil.classList.remove("mobilfix");
    mobilnav.classList.remove("py-5", "px-5");
    mobilnav.classList.add("py-10", "px-4");
  }
});

function menuOpen() {
  let menubar = document.getElementById("menubar");
  if (menubar.style.top == "-100%") {
    menubar.style.top = 0;
    menubar.classList.add("menuopen");
  } else {
    menubar.style.top = "-100%";
  }
}
