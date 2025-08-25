const animations = () => {
    const elements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    elements.forEach(element => {
        observer.observe(element);
    });
};

const initScrollAnimations = () => {
    const scrollElements = document.querySelectorAll('.scroll-animation');

    scrollElements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(20px)';
    });

    const handleScroll = () => {
        scrollElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                element.style.opacity = 1;
                element.style.transform = 'translateY(0)';
                element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
};

document.addEventListener('DOMContentLoaded', () => {
    animations();
    initScrollAnimations();
});