// Sticky Navbar Effect
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '10px 8%';
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        nav.style.padding = '20px 8%';
        nav.style.background = '#fff';
    }
});

// Simple Alert for Menu
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        const name = item.querySelector('h3').innerText;
        alert(`Anda memilih ${name}. Sila kunjungi kafe kami untuk memesan!`);
    });
});
