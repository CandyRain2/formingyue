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
    "<span style='font-size: 1.25rem; font-weight: bold;'>亲爱亲爱的明月：</span><br><br>你好，圣诞节快乐！<br><br>这是一封我想到哪写到哪的信，可能因为忙活完这个网站的排版后我脑子已经有点宕机了hh。但这并不代表我在准备礼物的过程中很有压力，我筹备得超级开心的！（想到明月将会是这个网站唯一的访客我直接原地幸福地飞升）仔细想想，一直以来，我个人真正的兴趣其实在于创作而非枯燥的技术钻研？无论是高中阶段做up主剪原神视频还是大一试着自己剪mad，都属于自己在创作方面浅薄的探索吧。",
    
    "而我在计算机的细分领域研究中之所以会选择前端也是因为，在当时我的认知里面，这是一个能将交互和技术结合的方向。可惜，在经历了系统性地学习之后，我发现绝大多数岗位并不会在意你的创作能力，相比之下他们对求职者代码技术的工程化能力更有要求，算是理想很丰满，现实很骨感了。但是！正是系统性的学习让我至少具备了创造一些其他人很难完成的东西的能力，而在这次的创作中，你就是我唯一的观众，嘿嘿。网站是我借助ai两天搭成的，网页头那个很惊艳的视觉效果是我找到的宝藏模版自带的，剩下的板块则是我自己瞎搞的。请尽情享用这份特殊的礼物！",
    
    "平心而论，我对现在这种过度商业化的圣诞节挺无感的。但“圣诞节”这个节日，在我的记忆里有着举足轻重的地位。在比你妹妹还小一点的年纪，每年的平安夜晚上，我妈妈会在跟我说“做个好梦”之前，问我想要什么圣诞礼物。她告诉我，圣诞老人会在夜里偷偷溜进小孩子的房间，把礼物放进孩子的袜子里。男孩子嘛，当然是喜欢一些舞枪弄棒的东西，我几乎每年都会想要那个装着火药能发射子弹的信号枪。神奇的是，第二天当我醒来时，我许愿的信号枪会真的出现在我的床头，而床头的袜子里，也总能摸出一封圣诞老人留给我的信。",
    
    "大概在我上小学一二年级的时候我已经有点不相信圣诞老人是真的了，因为问同学他们都从来没收到过圣诞老人送的礼物。于是我向妈妈表达了疑问，妈妈笑着把她的手机放在我的床头说帮我逮捕圣诞老人放礼物的实况，但狡猾圣诞老人总是能绕过层层防线轻松地推倒手机，在不露面的情况下把礼物悄悄地送到我手上。长大后和父母的聊天中我才得知，这一切原来是一场团伙作案：妈妈先在熄灯前套出我想要什么礼物，在我睡着后爸爸冲上街头一家店一家店地找礼物，最后买完回家悄悄把礼物放在我床头。",
    
    "现在回想起来，我可以说自己是在很小的时候就体验过幸福的孩子。而在写这封信时，回忆起过往的点点滴滴，也让我更加确信，我曾被人深深地爱着。老实说，我并不是一个很勇敢很坚强的人，但是这些被爱的记忆碎片总能支撑我度过眼前的生活，可能这反而是圣诞对我最大的意义吧。",
    
    "圣诞树可爱，送你。我也不知道我为什么选择在路边买下了这棵树，但是他真的很可爱啊，而且是你最喜欢的深绿色的！袜子可爱，送你。本来买来准备做圣诞礼物的容器来着，但是发现贺卡打印出来太大了，巧克力放里面又没有保护措施，干脆直接寄给你了。巧克力是我家长在圣诞节每年必买的费列罗，在我们那个小县城已经算是很高级很上档次的东西了，希望你品尝愉快，嘿嘿。<br><br>再次祝你圣诞节快乐！希望新的一年，我们都有追求幸福的勇气！",

    "<div style='text-align: right; margin-top: 3rem; font-size: 1.1rem;'>疏雨<br>2025年12月24日晚</div><br><div style='text-align: right; color: #666; font-size: 0.9rem;'>🎵《Christmas List》</div>"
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
            // Sky Blue Theme
            const skyBlue = '#70bbfd';
            letterContainer.style.border = `5px solid ${skyBlue}`;
            letterContainer.style.setProperty('--letter-color', skyBlue);
            letterContainer.style.backgroundColor = `color-mix(in srgb, ${skyBlue}, #fdfbf7 92%)`;
            
            // Text Alignment
            letterContainer.style.textAlign = 'left';
            letterContainer.style.padding = '4rem 5rem 3rem'; // Adjust padding for left-aligned text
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
             
             // Reset alignment to center for blessings
             if(letterContainer) {
                 letterContainer.style.textAlign = 'center';
                 letterContainer.style.padding = '3rem'; // Reset padding
             }
             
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
