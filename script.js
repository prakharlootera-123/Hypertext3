const audio = document.getElementById("main-audio");
const playBtn = document.getElementById("play-pause");
const progressBar = document.querySelector(".progress-bar");

let isPlaying = false;

function togglePlay() {
    if (isPlaying) {
        audio.pause();
        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    } else {
        audio.play();
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    }
    isPlaying = !isPlaying;
}

// Update progress bar as song plays
audio.addEventListener("timeupdate", (e) => {
    const currentTime = e.target.currentTime;
    const duration = e.target.duration;
    let progressWidth = (currentTime / duration) * 100;
    progressBar.style.width = `${progressWidth}%`;
});

playBtn.addEventListener("click", togglePlay);