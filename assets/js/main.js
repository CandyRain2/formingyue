/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== CHANGE BACKGROUND HEADER ===============*/
const scrollHeader = () =>{
    const header = document.getElementById('header')
    // When the scroll is greater than 50 viewport height, add the scroll-header class to the header tag
    this.scrollY >= 50 ? header.classList.add('bg-header') 
                       : header.classList.remove('bg-header')
}
window.addEventListener('scroll', scrollHeader)

/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () =>{
	const scrollUp = document.getElementById('scroll-up')
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
	this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
						: scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')
    
const scrollActive = () =>{
  	const scrollY = window.pageYOffset

	sections.forEach(current =>{
		const sectionHeight = current.offsetHeight,
			  sectionTop = current.offsetTop - 58,
			  sectionId = current.getAttribute('id'),
			  sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

		if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
			sectionsClass.classList.add('active-link')
		}else{
			sectionsClass.classList.remove('active-link')
		}                                                    
	})
}
window.addEventListener('scroll', scrollActive)

/*=============== PARALLAX ===============*/
let parallax = new Rellax('.parallax');

/*=============== GSAP ANIMATION ===============*/
gsap.from('.home__village', 1.2, {opacity: 0, y: 100, delay: .1})
gsap.from('.home__pine', 1.2, {opacity: 0, y: 150, delay: .3})
gsap.from('.home__mountain-2', 1.2, {opacity: 0, x: 150, delay: .5})
gsap.from('.home__mountain-3', 1.2, {opacity: 0, x: -150, delay: .6})
gsap.from('.home__mountain-1', 1.2, {opacity: 0, y: 250, delay: .7})
gsap.from('.home__moon', 1.2, {opacity: 0, y: 200, delay: .8})
gsap.from('.home__trineo', 1.2, {opacity: 0, x: -200, delay: .8})
gsap.from('.home__title', 1.2, {opacity: 0, y: -60, delay: 1})

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
})

sr.reveal(`.about__data, .celebrate__img`, {origin: 'right'})
sr.reveal(`.about__img, .celebrate__data`, {origin: 'left'})
sr.reveal(`.send__card`, {interval: 100})
sr.reveal(`.footer`)


/*=============== LETTER MODAL ===============*/
const letterData = [
    "<span style='font-size: 2rem'>To: Mingyue</span><br><br>From: candyrain",
    "Merry Christmas! 🎄<br><br>在这个寒冷的冬天，<br>愿我的祝福能给你带来一丝温暖。",
    "愿你的笑容像圣诞的灯火一样明亮，<br>愿你的生活像糖果一样甜蜜。",
    "新的一年，<br>希望你能心想事成，万事如意。<br>天天开心，不仅是圣诞节！",
    "<span style='font-size: 1.5rem'>Best Wishes!</span><br><br>Candyrain <br> 2024.12.24",
    "(Click again to close)"
];

let currentPageIndex = 0;
const letterOverlay = document.getElementById('letter-overlay');
const letterContainer = document.getElementById('letter-container');
const letterContent = document.getElementById('letter-content');
const openLetterBtn = document.getElementById('open-letter-btn');

if(openLetterBtn) {
    openLetterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        currentPageIndex = 0;
        showLetterPage(currentPageIndex);
        if(letterOverlay) letterOverlay.classList.add('show');
    });
}

if(letterContainer) {
    letterContainer.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent bubbling if we added click to overlay to close
        currentPageIndex++;
        if (currentPageIndex < letterData.length) {
            // Simple fade out/in effect
            if(letterContent) {
                letterContent.style.opacity = 0;
                setTimeout(() => {
                    showLetterPage(currentPageIndex);
                    letterContent.style.opacity = 1;
                }, 200);
            }
        } else {
            if(letterOverlay) letterOverlay.classList.remove('show');
        }
    });
}

function showLetterPage(index) {
    if(letterContent) letterContent.innerHTML = letterData[index];
}

// Optional: Close when clicking outside the letter
if(letterOverlay) {
    letterOverlay.addEventListener('click', () => {
        letterOverlay.classList.remove('show');
    });
}
