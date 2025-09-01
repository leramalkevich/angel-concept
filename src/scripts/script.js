import "../styles/styles.scss";
import "../styles/adaptive.scss";

let slidesIndicator = document.querySelectorAll('.slide-indicator');
let slides = document.querySelectorAll('.slide-item');
let currentSlide = 0;
let services = document.getElementById('services');
let menu = document.getElementById('menu');
let header = document.getElementById('header');
let menuBtn = document.getElementById('menu-btn');
if (menuBtn) {
    menuBtn.addEventListener('click', function (){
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
    services.addEventListener('click', function (){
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
    slidesIndicator.forEach((item, index)=>{
        item.addEventListener('click', function (){
            showSlide(index);
            currentSlide = index;
            clearInterval(0);
        })
    })
}
function showSlide(index) {
    slidesIndicator.forEach(item=>item.classList.remove('slide-indicator_active'));
    slides.forEach(item=>item.classList.remove('slide-item_active'))
    slidesIndicator[index].classList.add('slide-indicator_active');
    slides[index].classList.add('slide-item_active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

let slideInterval = setInterval(nextSlide, 5000);