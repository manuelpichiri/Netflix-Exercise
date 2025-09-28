/*import img1 from "./assets/imgs/movies/1.png";
import img2 from "./assets/imgs/movies/2.png";
import img3 from "./assets/imgs/movies/3.png";
import img4 from "./assets/imgs/movies/4.png";
import img5 from "./assets/imgs/movies/5.png";
import img6 from "./assets/imgs/movies/6.png";
import img7 from "./assets/imgs/movies/7.png";
import img8 from "./assets/imgs/movies/8.png";
import img9 from "./assets/imgs/movies/9.png";
import img10 from "./assets/imgs/movies/10.png";
import img11 from "./assets/imgs/movies/11.png";
import img12 from "./assets/imgs/movies/12.png";
import img13 from "./assets/imgs/movies/13.png";
import img14 from "./assets/imgs/movies/14.png";
import img15 from "./assets/imgs/movies/15.png";
import img16 from "./assets/imgs/movies/16.png";
import img17 from "./assets/imgs/movies/17.png";
import img18 from "./assets/imgs/movies/18.png";*/

/*imgForCards = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img12,
  img13,
  img14,
  img15,
  img16,
  img17,
  img18,
];*/
const carouselTrendingNow = document.querySelector(".swiper-wrapper");
const carouselWatchItAgain = document.querySelector(".watch-it-again");
const carouselNewRelases = document.querySelector(".new-releases");
const imgCardsTrandingNow = [
  { imgsPath: "./assets/1.png" },
  { imgsPath: "./assets/2.png" },
  { imgsPath: "./assets/3.png" },
  { imgsPath: "./assets/4.png" },
  { imgsPath: "./assets/5.png" },
  { imgsPath: "./assets/6.png" },
  { imgsPath: "./assets/7.png" },
  { imgsPath: "./assets/8.png" },
  { imgsPath: "./assets/9.png" },
  { imgsPath: "./assets/10.png" },
];

const imgCardsWatchItAgain = [
  { imgsPath: "./assets/11.png" },
  { imgsPath: "./assets/12.png" },
  { imgsPath: "./assets/13.png" },
  { imgsPath: "./assets/14.png" },
  { imgsPath: "./assets/15.png" },
  { imgsPath: "./assets/16.png" },
  { imgsPath: "./assets/17.png" },
  { imgsPath: "./assets/18.png" },
];

const imgCardNewRelases = [
  { imgsPath: "./assets/6.png" },
  { imgsPath: "./assets/7.png" },
  { imgsPath: "./assets/16.png" },
  { imgsPath: "./assets/10.png" },
  { imgsPath: "./assets/18.png" },
  { imgsPath: "./assets/8.png" },
  { imgsPath: "./assets/3.png" },
  { imgsPath: "./assets/4.png" },
  { imgsPath: "./assets/5.png" },
];

function CreateSlide(imgCardsTrandingNow, carouselTrendingNow) {
  for (let i = 0; i < imgCardsTrandingNow.length; i++) {
    const img = document.createElement("img");
    img.classList.add("img-fluid");
    img.src = imgCardsTrandingNow[i].imgsPath;
    const slide = document.createElement("div");
    slide.classList.add("swiper-slide");
    slide.appendChild(img);
    carouselTrendingNow.appendChild(slide);
  }
}

CreateSlide(imgCardsTrandingNow, carouselTrendingNow);
CreateSlide(imgCardsWatchItAgain, carouselWatchItAgain);
CreateSlide(imgCardNewRelases, carouselNewRelases);

var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 5,
  breakpoints: {
    576: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 10,
    },
    1024: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

var appendNumber = 4;
var prependNumber = 1;
document
  .querySelector(".prepend-2-slides")
  .addEventListener("click", function (e) {
    e.preventDefault();
    swiper.prependSlide([
      '<div class="swiper-slide">Slide ' + --prependNumber + "</div>",
      '<div class="swiper-slide">Slide ' + --prependNumber + "</div>",
    ]);
  });
document
  .querySelector(".prepend-slide")
  .addEventListener("click", function (e) {
    e.preventDefault();
    swiper.prependSlide(
      '<div class="swiper-slide">Slide ' + --prependNumber + "</div>"
    );
  });
document.querySelector(".append-slide").addEventListener("click", function (e) {
  e.preventDefault();
  swiper.appendSlide(
    '<div class="swiper-slide">Slide ' + ++appendNumber + "</div>"
  );
});
document
  .querySelector(".append-2-slides")
  .addEventListener("click", function (e) {
    e.preventDefault();
    swiper.appendSlide([
      '<div class="swiper-slide">Slide ' + ++appendNumber + "</div>",
      '<div class="swiper-slide">Slide ' + ++appendNumber + "</div>",
    ]);
  });
