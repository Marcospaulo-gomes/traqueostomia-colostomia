function openModal(videoId) {
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('mainVideo');
    const title = document.getElementById('modalTitle');
    
    // Configura o vídeo e o título baseado no card clicado
    if (videoId === 'video1') {
        video.src = 'video1.mp4'; // Substituir pelo link real
        title.innerText = 'Plano de Alta Traqueostomia';
    } else if (videoId === 'video2') {
        video.src = 'video2.mp4'; // Substituir pelo link real
        title.innerText = 'Plano de Alta Ostomia';
    }
    
    modal.style.display = 'block';
    video.play();
}

function closeModal() {
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('mainVideo');
    
    modal.style.display = 'none';
    video.pause();
    video.src = ''; // Limpa a fonte para parar o carregamento
}

// Fecha o modal ao clicar fora dele
window.onclick = function(event) {
    const modal = document.getElementById('videoModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Smooth Scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
