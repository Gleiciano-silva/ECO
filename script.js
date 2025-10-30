const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

const navLinks = document.querySelectorAll('.navbar .nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

const serviceBoxes = document.querySelectorAll('.service-box');

serviceBoxes.forEach(box => {
    const img = box.querySelector('img');
    box.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.1)';
    });
    box.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
    });
});

serviceBoxes.forEach(box => {
    const serText = box.querySelector('.ser-text');
    box.addEventListener('mouseenter', () => {
        serText.style.backgroundColor = getComputedStyle(document.documentElement)
            .getPropertyValue('--primary-color');
        serText.querySelector('p, h4').style.color = '#fff';
    });
    box.addEventListener('mouseleave', () => {
        serText.style.backgroundColor = '#fff';
        serText.querySelector('p, h4').style.color = '#000';
    });
});

const navButtons = document.querySelectorAll('.nav-btn a');

navButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.backgroundColor = getComputedStyle(document.documentElement)
            .getPropertyValue('--secondary-color');
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.backgroundColor = getComputedStyle(document.documentElement)
            .getPropertyValue('--primary-color');
    });
});