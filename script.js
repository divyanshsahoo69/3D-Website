// ITERATION 6: CYBORG_NEXUS - LOGIC

document.addEventListener('DOMContentLoaded', () => {
    
    // Typewriter Effect for Hero Section
    const typeTarget = document.getElementById('typewriter');
    const textStr = "HUMANITY V2.0 // CYBERNETIC ENHANCEMENT LANDING PLATFORM.";
    let i = 0;
    
    function typeWriter() {
        if (i < textStr.length) {
            typeTarget.innerHTML += textStr.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    setTimeout(typeWriter, 500);

    // Flat 2D Scroll Reveal Observer (No 3D effects per strict rules)
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // Navigation Active State Updater
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Form Intercept Simulator
    const form = document.getElementById('uplinkForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = "ENCRYPTING DATA...";
        btn.style.backgroundColor = "var(--accent-neon)";
        btn.style.color = "var(--bg-base)";
        
        setTimeout(() => {
            btn.innerText = "TRANSMISSION SUCCESSFUL";
            btn.style.backgroundColor = "#00ff66";
            btn.style.borderColor = "#00ff66";
            form.reset();
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = "transparent";
                btn.style.color = "var(--accent-neon)";
                btn.style.borderColor = "var(--accent-neon)";
            }, 3000);
        }, 1500);
    });
});