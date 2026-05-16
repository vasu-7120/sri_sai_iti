const hamburger = document.querySelector('.hamburger-menu');
const sidebar = document.querySelector('.sidebar');
hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('header nav a, .sidebar a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});
