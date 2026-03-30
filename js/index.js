document.addEventListener('DOMContentLoaded', () => {
    const profiles = document.querySelectorAll('.profile');

    profiles.forEach(profile => {
        profile.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default link behavior

            const img = profile.querySelector('img');
            const name = profile.querySelector('figcaption').textContent;

            // Store in localStorage
            localStorage.setItem('perfilAtivoNome', name);
            localStorage.setItem('perfilAtivoImagem', img.getAttribute('src'));

            // Navigate to catalog
            window.location.href = profile.getAttribute('href');
        });
    });
});