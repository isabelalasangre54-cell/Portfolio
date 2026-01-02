const scrollHeader = () =>{
    const header = document.getElementById('header')
    // Add a class if the bottom offset is greater than 50 of the viewport
    this.scrollY >= 50 ? header.classList.add('scroll-header') 
                       : header.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

const sections = document.querySelectorAll('section[id]')
    
function scrollActive(){
  	const scrollY = window.pageYOffset

	sections.forEach(current =>{
		const sectionHeight = current.offsetHeight,
			  sectionTop = current.offsetTop - 58,
			  sectionId = current.getAttribute('id')

		if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
			document.querySelector('nav_menu a[href*=' + sectionId + ']').classList.add('active-link')
		}else{
			document.querySelector('nav_menu a[href*=' + sectionId + ']').classList.add('active-link')
		}                                                    
	})
}
window.addEventListener('scroll', scrollActive)


let mixerPhotos = mixitup(' .gallery_container', {
    selectors: {
        target: ' .gallery_card'
    },
    animation: {
        duration: 300
    }
});

const linkGallery = document.querySelectorAll('.gallery_item')

function activeGallery(){
    linkGallery.forEach(l=> l.classList.remove('active-gallery'))
    this.classList.add('active-gallery')
}

linkWork.forEach(l=> l.addEventListener('click', activeGallery))

let swiperAchievement = new Swiper(".achievement", {
});

const themeButton = document.getElementById('theme-button')
const lightTheme = 'light-theme'
const iconTheme = 'bx-sun'


const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')


const getCurrentTheme = () => document.body.classList.contains(lightTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'bx bx-moon' : 'bx bx-sun'


if (selectedTheme) {
 
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](lightTheme)
  themeButton.classList[selectedIcon === 'bx bx-moon' ? 'add' : 'remove'](iconTheme)
}


themeButton.addEventListener('click', () => {
    
    document.body.classList.toggle(lightTheme)
    themeButton.classList.toggle(iconTheme)
    
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})