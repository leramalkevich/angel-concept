import "../styles/styles.scss";
import "../styles/adaptive.scss";

let slidesIndicator = document.querySelectorAll('.slide-indicator');
let slides = document.querySelectorAll('.slide-item');
let currentSlide = 0;
const totalSlides = slides.length;
let services = document.getElementById('services');
let menu = document.getElementById('menu');
let header = document.getElementById('header');
let menuBtn = document.getElementById('menu-btn');
let slideInterval = setInterval(nextSlide, 5000);
if (menuBtn) {
    menuBtn.addEventListener('click', function () {
        menu.classList.toggle('navigation__block-active');
        if (menu.classList.contains('navigation__block-active')) {
            services.classList.add('menu__link-active');
            header.classList.add('header-active');
            menuBtn.classList.add('menu__button-active');
        } else {
            services.classList.remove('menu__link-active');
            header.classList.remove('header-active');
            menuBtn.classList.remove('menu__button-active');
        }
    })
}
if (services) {
    services.addEventListener('click', function () {
        menu.classList.toggle('navigation__block-active');
        if (menu.classList.contains('navigation__block-active')) {
            services.classList.add('menu__link-active');
            header.classList.add('header-active');
        } else {
            services.classList.remove('menu__link-active');
            header.classList.remove('header-active');
        }
    });
}

if (slidesIndicator) {
    slidesIndicator.forEach((item, index) => {
        item.addEventListener('click', function () {
            clearInterval(slideInterval);
            currentSlide = index;
            showSlide(currentSlide);

            slideInterval = setTimeout(()=>{
                nextSlide();
            }, 5000);
        })
    })
}

function showSlide(index) {
    clearInterval(slideInterval);
    slidesIndicator.forEach(item => item.classList.remove('slide-indicator_active'));
    slides.forEach(item => item.classList.remove('slide-item_active'));
    slidesIndicator[index].classList.add('slide-indicator_active');
    slides[index].classList.add('slide-item_active');
    slideInterval = setTimeout(() => {
        nextSlide();
    }, 5000);
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
    } else {
        currentSlide = 0;
    }
    showSlide(currentSlide);
}

showSlide(currentSlide);