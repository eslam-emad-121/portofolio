/*==================== MENU SHOW & HIDDEN ====================*/

/*===== MENU SHOW =====*/
/* Validate if constant exists */

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */

/*==================== REMOVE MENU MOBILE ====================*/

/*==================== CHANGE BACKGROUND HEADER ====================*/
const scrollheader =  () =>{
   const header= document.getElementById('header');

   window.scrollY >= 50 ? header.classList.add('scroll-header') 
   :header.classList.remove('scroll-header');
}

window.addEventListener('scroll',scrollheader);
/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/

/*==================== SCROLL ABOUT ANIMATION ====================*/
gsap.registerPlugin(ScrollTrigger);

gsap.from(".about-container", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 80%",
    },
    opacity: 0,
    y: 60,
    duration: 1.2,
    ease: "power3.out"
});

gsap.from(".skills-card", {
    scrollTrigger: {
        trigger: ".skills",
        start: "top 80%",
    },
    opacity: 0,
    y: 100,
    duration: 1,
    ease: "power3.out"
});

gsap.from(".project-card", {
    scrollTrigger: {
        trigger: ".projects",
        start: "top 80%",
    },
    opacity: 0,
    y: 60,
    duration: 0.7,
    
    ease: "power3.out"
});
/*==================== DARK LIGHT THEME ====================*/

window.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('theme-toggle');

    function applyTheme(theme) {
        if (theme === 'light') {
            document.body.classList.add('light-theme');
            toggleBtn.classList.remove('ri-sun-line');
            toggleBtn.classList.add('ri-moon-line');
        } else {
            document.body.classList.remove('light-theme');
            toggleBtn.classList.add('ri-sun-line');
            toggleBtn.classList.remove('ri-moon-line');
        }
        localStorage.setItem('theme', theme);
    }

    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    toggleBtn.addEventListener('click', () => {
        const isLight = document.body.classList.contains('light-theme');
        applyTheme(isLight ? 'dark' : 'light');
    });
});

/*==================== MIXITUP FILTER PORTFOLIO ====================*/

/* Active work */

/*==================== EMAIL JS ====================*/

const contactForm = document.getElementById('contact-form'),
      contactName = document.getElementById('contact-name'),
      contactEmail = document.getElementById('contact-email'),
      contactMessage = document.getElementById('contact-message'),
      message = document.getElementById('message');


      const sendEmail = (e) => {
        e.preventDefault();


        if(contactName.value === '' || 
            contactEmail.value === '' ||
            contactMessage.value === ''
        ) {
            

               message.textContent = 'Please fill in all fields';


               setTimeout(() =>{
                message.textContent = '';
               },3000);


    } else{
        emailjs.sendForm('service_x11gfml', 'template_vij7q2t', '#contact-form','qK90B4jY-l3tpZcPy').then(
                () => {
                         message.textContent = '✅ Message sent successfully.'; // ✅ fix 4
                         message.style.color = 'green';
                         contactForm.reset();

                setTimeout(() => {
                    message.textContent = '';
                }, 5000);

                },
                (error) => {
                    console.log('FAILED...', error);
                });
    }
}

    contactForm.addEventListener('submit', sendEmail);



/*==================== SCROLL REVEAL ANIMATION ====================*/
//--------------------------------------------------------------------------------------------
/* NAV TOGGLE */
const navToggle = document.querySelector('.nav-toggle');
const navClose  = document.querySelector('.nav-close');
const navMenu   = document.querySelector('.nav-menu');
const navLinks  = document.querySelectorAll('.nav-link');

// open menu
navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
});

// close menu
navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
});

// close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});