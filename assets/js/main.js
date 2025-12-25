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

sr.reveal(`.about__data, .celebrate__img-wrapper`, {origin: 'right'})
sr.reveal(`.about__img, .celebrate__data`, {origin: 'left'})
sr.reveal(`.send__card`, {interval: 100})
sr.reveal(`.footer`)


/*=============== LETTER MODAL & CHARACTER BLESSINGS ===============*/
const letterData = [
    "<span style='font-size: 2rem'>To: Mingyue</span><br><br>From: candyrain",
    "Merry Christmas! 🎄<br><br>在这个寒冷的冬天，<br>愿我的祝福能给你带来一丝温暖。",
    "愿你的笑容像圣诞的灯火一样明亮，<br>愿你的生活像糖果一样甜蜜。",
    "新的一年，<br>希望你能心想事成，万事如意。<br>天天开心，不仅是圣诞节！",
    "<span style='font-size: 1.5rem'>Best Wishes!</span><br><br>Candyrain <br> 2024.12.24",
    "(Click again to close)"
];

const characterBlessings = {
    'aglaea': {
        // Aglaea: Amphoreus, Gold, Dressmaking. "Golden threads", "Fate". 
        // Color: Gold.
        message: "May the golden threads of fate weave a tapestry of eternal joy for you. Shine on, my dear, like the dawn over Amphoreus. \n\n 愿命运的金线为你编织出永恒的喜悦。亲爱的，愿你如翁法罗斯的黎明般闪耀。",
        color: "#E2B22E", // Gold
        cnName: "阿格莱雅"
    },
    'argenti': {
        // Argenti: Knight of Beauty. "Idrila", "Rose".
        // Color: Red.
        message: "I swear by my rose, your soul shines with a brilliance that rivals the stars! May the Goddess Idrila bless your noble heart with eternal Beauty. \n\n 我以玫瑰起誓，你的灵魂闪耀着比肩群星的光辉！愿纯美女神伊德莉拉赐福于你高尚的心灵。",
        color: "#c61e28", // User specified Argenti color
        cnName: "银枝"
    },
    'mydei': {
        // "Wan Di" (Mydei) -> User specified Red.
        message: "The path ahead may be thorny, but victory belongs to the brave. Face every challenge with your head held high. You are undefeated. \n\n 前方的道路或许布满荆棘，但胜利属于勇者。昂首面对每一个挑战吧，你是不可战胜的。",
        color: "#db674a", // User specified Mydei color
        cnName: "万敌"
    },
    'sapphire': {
        // Sapphire: IPC Stoneheart. "Blue".
        message: "Every choice in life has a price, but kindness always yields the highest return. May your investments in happiness pay off this season. \n\n 生活中的每一个选择都有代价，但善良总能带来最高的回报。愿你对幸福的投资在这个季节获得丰收。",
        color: "#6a69e9", // User specified Sapphire color
        cnName: "赛飞儿"
    }
};

let currentPageIndex = 0;
let isSinglePageMode = false;

const letterOverlay = document.getElementById('letter-overlay');
const letterContainer = document.getElementById('letter-container');
const letterContent = document.getElementById('letter-content');
const openLetterBtn = document.getElementById('open-letter-btn');
const characterCards = document.querySelectorAll('.character-card');

// Open Letter
if(openLetterBtn) {
    openLetterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        isSinglePageMode = false;
        currentPageIndex = 0;
        showLetterPage(currentPageIndex);
        if(letterContainer) {
            letterContainer.style.border = "none"; // Reset border for normal letter
            letterContainer.style.setProperty('--letter-color', 'transparent'); // Hide decorations
            letterContainer.style.backgroundColor = '#fdfbf7'; // Reset background
        }
        if(letterOverlay) letterOverlay.classList.add('show');
    });
}

// Character Clicks
characterCards.forEach(card => {
    card.addEventListener('click', (e) => {
        e.stopPropagation();
        const characterKey = card.getAttribute('data-character').toLowerCase();
        const name = card.querySelector('.send__title').innerText;
        const blessing = characterBlessings[characterKey];
        
        if (blessing) {
             isSinglePageMode = true;
             
             // Content with message body and signature at bottom right
             if(letterContent) {
                 letterContent.innerHTML = `
                    <div style="flex-grow: 1; display: flex; align-items: center;">
                        <p class="letter-body" style='color: ${blessing.color}; font-weight: 500;'>
                            ${blessing.message.replace(/\n/g, '<br>')}
                        </p>
                    </div>
                    <div class="letter-signature" style="color: ${blessing.color}">
                        -- ${name}&nbsp;&nbsp;<span style="font-weight: normal;">${blessing.cnName || ''}</span>
                    </div>
                 `;
             }
             
             // Apply colored border and background tint
             if(letterContainer) {
                 letterContainer.style.border = `5px solid ${blessing.color}`;
                 letterContainer.style.setProperty('--letter-color', blessing.color);
                 // Apply a very faint version of the color as background
                 // Using a simple opacity overlay approach via background-color isn't enough if we want to keep the texture
                 // But since we removed lines, a solid faint tint is fine.
                 // We can use hex with opacity for direct compatibility if we don't rely on color-mix (for older browser safety, though modern is fine)
                 // Let's stick to the color-mix CSS approach which is triggered by the variable presence.
                 // OR directly set background color here for simplicity.
                 
                 // Let's use a light hex manipulation or rgba if possible, but blessing.color is hex.
                 // Simple hack: Set background color to a mix using standard CSS in the style attribute.
                 letterContainer.style.backgroundColor = `color-mix(in srgb, ${blessing.color}, #fdfbf7 92%)`;
             }

             if(letterOverlay) letterOverlay.classList.add('show');
        }
    });
});

// Modal Interaction (Close or Next Page)
if(letterContainer) {
    letterContainer.addEventListener('click', (e) => {
        e.stopPropagation(); 
        
        if (isSinglePageMode) {
            // Close immediately on click in single page mode
            if(letterOverlay) letterOverlay.classList.remove('show');
        } else {
            // Letter pagination logic
            currentPageIndex++;
            if (currentPageIndex < letterData.length) {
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
        }
    });
}

function showLetterPage(index) {
    if(letterContent) {
        // Reset layout for normal pages (black text)
        // We use a simpler structure for the main letter which defaults to inherited styles (black/gray)
        letterContent.innerHTML = letterData[index];
    }
}

// Close when clicking overlay background
if(letterOverlay) {
    letterOverlay.addEventListener('click', () => {
        letterOverlay.classList.remove('show');
    });
}

/*==================== KEKE PHOTO INTERACTION ====================*/
const kekePhoto = document.getElementById('keke-photo');
if(kekePhoto) {
    kekePhoto.addEventListener('click', () => {
        kekePhoto.style.opacity = '0';
        setTimeout(() => {
            if(kekePhoto.src.includes('keke.jpg') && !kekePhoto.src.includes('keke_with_hat.jpg')) {
                kekePhoto.src = 'assets/img/keke_with_hat.jpg';
            } else {
                kekePhoto.src = 'assets/img/keke.jpg';
            }
            kekePhoto.style.opacity = '1';
        }, 100);
    });
}
