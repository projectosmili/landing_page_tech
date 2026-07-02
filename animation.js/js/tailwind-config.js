tailwind.config = {
  theme: {
    extend: {
      keyframes: {
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      animation: {
        'slide-left': 'slideInLeft 1s ease-out forwards',
        
        'slide-left-delay-1': 'slideInLeft 1s ease-out 0.5s forwards', 
        'slide-left-delay-2': 'slideInLeft 1s ease-out 1s forwards',
      }
    }
  }
}

const swiper = new Swiper(".projectSwiper", {

    loop: true,

    speed: 800,

    autoplay: {
        delay: 3500,
        disableOnInteraction: false
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true
    }

});