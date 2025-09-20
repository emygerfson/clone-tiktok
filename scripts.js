const videos = document.querySelectorAll('.video video');

const conteiner = document.querySelector('.videos-container');

function tocarVideo() {
    const alturaTela = window.innerHeight;

    const videoAtual = Math.round(conteiner.scrollTop / alturaTela);

    videos.forEach((video, index) => {
        if (index === videoAtual) {
            video.play();
        } else {
            video.pause();
            video.currentTime = 0;
        }
    });

}

conteiner.addEventListener('scroll', tocarVideo);
tocarVideo();
