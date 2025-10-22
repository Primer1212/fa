document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('nav a');
    const burgerMenu = document.querySelector('.burger-menu');
    const nav = document.querySelector('nav');
    
    burgerMenu.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (window.innerWidth <= 768) {
                burgerMenu.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = '';
            }
            
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('h2, .intro-block1, .about-content, .house-card, .food-menu, .about-highlights, .main-content h1');
    
    animatedElements.forEach(element => {
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });

    const mainTitle = document.querySelector('.main-content h1');
    if (mainTitle) {
        mainTitle.classList.remove('animate-on-scroll');
        mainTitle.classList.add('animate-fade');
        setTimeout(() => {
            mainTitle.classList.add('animated');
        }, 300);
    }

    const carousel = document.querySelector('.about-highlights');
    const dotsContainer = document.querySelector('.carousel-dots');
    
    if (carousel && dotsContainer && window.innerWidth <= 768) {
        const items = carousel.querySelectorAll('.highlight-item');
        let currentIndex = 0;
        
        items.forEach((item, index) => {
            const dot = document.createElement('div');
            dot.classList.add('carousel-dot');
            if (index === 0) dot.classList.add('active');
            
            dot.addEventListener('click', () => {
                scrollToSlide(index);
            });
            
            dotsContainer.appendChild(dot);
        });
        
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        
        function scrollToSlide(index) {
            const itemWidth = items[0].offsetWidth;
            carousel.scrollTo({
                left: itemWidth * index,
                behavior: 'smooth'
            });
        }
        
        let scrollTimeout;
        carousel.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                const scrollLeft = carousel.scrollLeft;
                const itemWidth = items[0].offsetWidth;
                const newIndex = Math.round(scrollLeft / itemWidth);
                
                if (newIndex !== currentIndex && newIndex >= 0 && newIndex < items.length) {
                    currentIndex = newIndex;
                    dots.forEach((dot, i) => {
                        dot.classList.toggle('active', i === currentIndex);
                    });
                }
            }, 100);
        });
    }
});