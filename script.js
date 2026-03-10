// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');

    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Swiper configurations
    const commonSwiperConfig = {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        breakpoints: {
            480: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 30,
            },
        }
    };

    // Initialize "New In" Swiper
    const newInSwiper = new Swiper('.new-in-swiper', {
        ...commonSwiperConfig,
        navigation: {
            nextEl: '.new-in-next',
            prevEl: '.new-in-prev',
        },
    });

    // Initialize "Kids Abaya" Swiper
    const kidsSwiper = new Swiper('.kids-swiper', {
        ...commonSwiperConfig,
        navigation: {
            nextEl: '.kids-next',
            prevEl: '.kids-prev',
        },
    });

    // Initialize "Hijabs" Swiper
    const hijabSwiper = new Swiper('.hijab-swiper', {
        ...commonSwiperConfig,
        navigation: {
            nextEl: '.hijab-next',
            prevEl: '.hijab-prev',
        },
    });

    // Initialize Testimonial Swiper
    const testimonialSwiper = new Swiper('.testimonial-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
    });
});
