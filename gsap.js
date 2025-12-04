
document.addEventListener('DOMContentLoaded', function() {
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline();
    tl.from('.top-bar', {
        duration: 0.8,
        y: -50,
        opacity: 0,
        ease: "power2.out"
    })
    .from('.header', {
        duration: 0.8,
        y: -50,
        opacity: 0,
        ease: "power2.out"
    }, "-=0.5")
    .from('.hero-title', {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: "power2.out"
    })
    .from('.hero-subtitle', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: "power2.out"
    }, "-=0.5")
    .from('.cta-btn', {
        duration: 0.8,
        scale: 0.8,
        opacity: 0,
        ease: "back.out(1.7)"
    }, "-=0.3");
    gsap.from('.welcome-section .section-title', {
        scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 50,
        opacity: 0,
        ease: "power2.out"
    });
    gsap.from('.welcome-content', {
        scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 30,
        opacity: 0,
        ease: "power2.out",
        delay: 0.3
    });
    gsap.from('.welcome-image', {
        scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        x: 50,
        opacity: 0,
        ease: "power2.out",
        delay: 0.6
    });
    gsap.from('.divider', {
        scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 60%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        scaleX: 0,
        ease: "power2.out",
        delay: 0.9
    });
    gsap.from('.doctor-info', {
        scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 50%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 30,
        opacity: 0,
        ease: "power2.out",
        delay: 1.2
    });
    gsap.from('.news-item', {
        scrollTrigger: {
            trigger: '.news-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.3,
        ease: "power2.out"
    });
    gsap.from('.appointment-section .section-title', {
        scrollTrigger: {
            trigger: '.appointment-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 50,
        opacity: 0,
        ease: "power2.out"
    });
    gsap.from('.appointment-form-container', {
        scrollTrigger: {
            trigger: '.appointment-section',
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        x: -50,
        opacity: 0,
        ease: "power2.out",
        delay: 0.3
    });
    gsap.from('.appointment-image', {
        scrollTrigger: {
            trigger: '.appointment-section',
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        x: 50,
        opacity: 0,
        ease: "power2.out",
        delay: 0.6
    });
    gsap.from('.form-group', {
        scrollTrigger: {
            trigger: '.appointment-form',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.9
    });
    gsap.from('.submit-btn', {
        scrollTrigger: {
            trigger: '.appointment-form',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        scale: 0.8,
        opacity: 0,
        ease: "back.out(1.7)",
        delay: 1.2
    });
    gsap.from('.footer-column', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: "power2.out"
    });
});