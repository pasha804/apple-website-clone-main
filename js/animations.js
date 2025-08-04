// Initialize GSAP animations
document.addEventListener('DOMContentLoaded', function() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate navbar on scroll
    gsap.to(".glass-nav", {
      scrollTrigger: {
        trigger: "body",
        start: "50px top",
        toggleActions: "play none none reverse",
        markers: false
      },
      backgroundColor: "rgba(10, 10, 10, 0.95)",
      duration: 0.3,
      ease: "power2.inOut"
    });
    
    // Animate hero sections
    gsap.utils.toArray(".parallax").forEach(section => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          toggleActions: "play none none none"
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out"
      });
    });
    
    // Animate product cards
    gsap.utils.toArray(".product-card").forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: i * 0.1,
        ease: "back.out(1.7)"
      });
    });
    
    // Floating animation for Apple logo
    gsap.to(".applelogo", {
      y: -5,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    
    // Micro-interactions for nav links
    document.querySelectorAll('.navlink').forEach(link => {
      link.addEventListener('mouseenter', () => {
        gsap.to(link, {
          scale: 1.05,
          duration: 0.2,
          ease: "power2.out"
        });
      });
      
      link.addEventListener('mouseleave', () => {
        gsap.to(link, {
          scale: 1,
          duration: 0.2,
          ease: "power2.out"
        });
      });
    });
    
    // Background particle animation
    const particles = document.querySelector('.particles');
    if (particles) {
      gsap.to(particles, {
        backgroundPosition: "50% 100%",
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "none"
      });
    }
    
    // Scroll to reveal animations
    gsap.utils.toArray("[data-scroll]").forEach(element => {
      const animationType = element.getAttribute("data-scroll") || "fadeIn";
      
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        opacity: 0,
        duration: 1,
        y: animationType === "fadeIn" ? 30 : 0,
        x: animationType === "fadeLeft" ? -30 : animationType === "fadeRight" ? 30 : 0,
        ease: "power2.out",
        onComplete: () => {
          element.classList.add("is-visible");
        }
      });
    });
  });

  