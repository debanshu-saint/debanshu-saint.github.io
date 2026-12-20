/*=============== SHOW & CLOSE MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Show menu */
if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

/* Hide menu */
if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')
   })
}

/*=============== REMOVE MOBILE MENU ===============*/
const navLink = document.querySelectorAll('.nav__link, .nav__contact')

const linkAction = () =>{
   const navMenu = document.getElementById('nav-menu')
   // When we click on each nav__link, we remove the show-menu class
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== HOME TEXT CIRCULAR ===============*/
const homeText = document.getElementById('home-text')

if(homeText){
   // Converts text into an array of characters
   const characters = homeText.textContent.trim().split('')

   // Angle for each character; length counts the number of characters
   const angle = 360 / characters.length

   // Clears the original content
   homeText.textContent = ''

   // Iterates through each character
   characters.forEach((char, i) =>{
      // Creates a <span> for each letter
      const span = document.createElement('span')

      // Inserts each character into the span
      span.textContent = char

      // Rotates each letter based on its index to form the circle
      span.style.transform = `rotate(${i * angle}deg)`

      // Appends the span to the main container
      homeText.appendChild(span)
   })
}

/*=============== HOME TYPED JS ===============*/
if(document.getElementById('home-typed') && typeof Typed !== 'undefined'){
   new Typed('#home-typed', {
      // Insert professions
      strings: ['Cybersecurity Learner', 'Ethical Hacker in Training', 'Linux Enthusiast'],
      typeSpeed: 80,
      backSpeed: 50,
      backDelay: 1500,
      loop: true
   })
}

/*=============== CHANGE HEADER STYLES ===============*/
const scrollHeader = () =>{
   const header = document.getElementById('header')
   // Add a class if the bottom scroll of the viewport is greater than 50 of the viewport height
   window.scrollY >= 50 ? header.classList.add('blur-header')
                        : header.classList.remove('blur-header')
}
window.addEventListener('scroll', scrollHeader)
scrollHeader()

/*=============== SWIPER WORK ===============*/
if(typeof Swiper !== 'undefined'){
   new Swiper('.work__swiper', {
      loop: false,
      grabCursor: true,
      spaceBetween: 24,
      slidesPerView: 1,

      pagination: {
         el: '.swiper-pagination',
         clickable: true,
      },

      breakpoints: {
         640: {
            slidesPerView: 2,
         },
         1150: {
            slidesPerView: 3,
            spaceBetween: 32,
         },
      },
   })
}

/*=============== SERVICES ACCORDION ===============*/
const servicesButtons = document.querySelectorAll('.services__button')

// It iterates over each button found
servicesButtons.forEach(button =>{
   button.addEventListener('click', () =>{
      // Get the class of the clicked button (.services__card) and ⬇
      const servicesCard = button.parentElement

      // Check already has the services-open class (Returns true or false)
      const isOpen = servicesCard.classList.contains('services-open')

      // Close all other services data
      document.querySelectorAll('.services__card').forEach(card =>{
         card.classList.remove('services-open')
      })

      // If the clicked card was closed, it opens it
      if(!isOpen){
         servicesCard.classList.add('services-open')
      }
   })
})

// Open the first service by default
const firstService = document.querySelector('.services__card')
if(firstService) firstService.classList.add('services-open')

/*=============== TESTIMONIALS OF DUPLICATE CARDS ===============*/
// Get all testimonial sliders
const testimonialsSliders = document.querySelectorAll('.testimonials__track')

testimonialsSliders.forEach(slider =>{
   // Get the child testimonial sliders and create a copy of all cards
   // (... spread operator) converts the collection into an array
   const cards = [...slider.children]

   // Duplicate the card and append it at the end
   cards.forEach(card =>{
      const clone = card.cloneNode(true)
      clone.setAttribute('aria-hidden', 'true')
      slider.appendChild(clone)
   })
})

/*=============== CONTACT FORM (Web3Forms) ===============*/
// Messages from the form are emailed to the address you registered at https://web3forms.com
// Paste your free access key below (it is safe to keep it in public code).
const WEB3FORMS_KEY = '9b1e9c5a-0cad-4837-aef8-a6e87815cc6e'

const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

const showContactMessage = (text) =>{
   contactMessage.textContent = text
   setTimeout(() => contactMessage.textContent = '', 6000)
}

const sendEmail = async (e) =>{
   // Prevent the page from reloading
   e.preventDefault()

   if(WEB3FORMS_KEY.startsWith('YOUR_')){
      showContactMessage('Message not sent (email service not set up yet) ❌')
      return
   }

   const button = contactForm.querySelector('button[type="submit"]'),
         buttonHTML = button.innerHTML

   button.disabled = true
   button.textContent = 'Sending...'

   try{
      const data = Object.fromEntries(new FormData(contactForm))

      const response = await fetch('https://api.web3forms.com/submit', {
         method: 'POST',
         headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
         body: JSON.stringify({
            ...data,
            access_key: WEB3FORMS_KEY,
            subject: 'New message from your portfolio website',
            from_name: 'Portfolio website'
         })
      })
      const result = await response.json()

      if(result.success){
         // Show sent message and clear input fields
         showContactMessage('Message sent successfully ✅')
         contactForm.reset()
      }else{
         showContactMessage('Message not sent, please try again ❌')
      }
   }catch(error){
      showContactMessage('Message not sent (network error) ❌')
   }finally{
      button.disabled = false
      button.innerHTML = buttonHTML
   }
}
if(contactForm) contactForm.addEventListener('submit', sendEmail)

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () =>{
   const scrollUpBtn = document.getElementById('scroll-up')
   // When the scroll is higher than 350 viewport height, add the show-scroll class
   window.scrollY >= 350 ? scrollUpBtn.classList.add('show-scroll')
                         : scrollUpBtn.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)
scrollUp()

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
   const scrollDown = window.scrollY

   sections.forEach(current =>{
      const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 120,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector('.nav__list a[href*=' + sectionId + ']')

      if(sectionsClass){
         if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link')
         }else{
            sectionsClass.classList.remove('active-link')
         }
      }
   })
}
window.addEventListener('scroll', scrollActive)

/*=============== CUSTOM CURSOR ===============*/
const cursor = document.getElementById('cursor')

if(cursor){
   // Store mouse position
   let mouseX = 0,  // Horizontal position (X-axis)
       mouseY = 0   // Vertical position (Y-axis)

   const moveCursor = () =>{
      // Centers the element at the pointer
      cursor.style.transform = `translate(${mouseX - cursor.offsetWidth / 2}px, ${mouseY - cursor.offsetHeight / 2}px)`

      // Repeats the function with each movement
      requestAnimationFrame(moveCursor)
   }
   moveCursor()

   // Detects mouse movement and updates positions
   window.addEventListener('mousemove', e =>{
      mouseX = e.clientX  // Save position X
      mouseY = e.clientY  // Save position Y
   })

   /* Hide custom cursor on links */
   document.querySelectorAll('a, button').forEach(link =>{
      // Mouse enters the link and hides the cursor
      link.addEventListener('mouseenter', () => cursor.classList.add('hide-cursor'))

      // Mouse exits the link and shows the cursor
      link.addEventListener('mouseleave', () => cursor.classList.remove('hide-cursor'))
   })
}

/*=============== SCROLLREVEAL ANIMATION ===============*/
if(typeof ScrollReveal !== 'undefined'){
   const sr = ScrollReveal({
      origin: 'top',
      distance: '60px',
      duration: 2500,
      delay: 300,
      // reset: true, // Animations repeat
   })

   sr.reveal('.home__subtitle, .home__title, .home__description')
   sr.reveal('.home__image', {delay: 500, scale: 0.9})
   sr.reveal('.about__title', {origin: 'left'})
   sr.reveal('.about__data', {origin: 'right'})
   sr.reveal('.section__title')
   sr.reveal('.work__swiper', {delay: 400})
   sr.reveal('.services__card', {interval: 100})
   sr.reveal('.skills__description')
   sr.reveal('.skills__card', {interval: 100})
   sr.reveal('.certs__card', {interval: 100})
      sr.reveal('.contact__form', {origin: 'left'})
   sr.reveal('.contact__card', {origin: 'right', interval: 100})
   sr.reveal('.footer__container > *', {interval: 100})
}
