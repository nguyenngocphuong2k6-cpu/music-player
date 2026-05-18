const songs = [

    {
        title: "Blinding Lights",
        artist: "The Weeknd",
        src: "music/blinding-lights.mp3",
        cover: "images/blinding-lights.jpg"
    },

    {
        title: "Faded",
        artist: "Alan Walker",
        src: "music/faded.mp3",
        cover: "images/faded.jpg"
    },

    {
        title: "Golden Hour",
        artist: "JVKE",
        src: "music/golden-hour.mp3",
        cover: "images/golden-hour.jpg"
    },

    {
        title: "Until I Found You",
        artist: "Stephen Sanchez",
        src: "music/until-i-found-you.mp3",
        cover: "images/until-i-found-you.jpg"
    },

    {
        title: "Stay",
        artist: "The Kid LAROI & Justin Bieber",
        src: "music/stay.mp3",
        cover: "images/stay.jpg"
    },

    {
        title: "Shape of You",
        artist: "Ed Sheeran",
        src: "music/shape-of-you.mp3",
        cover: "images/shape-of-you.jpg"
    },

    {
        title: "Someone You Loved",
        artist: "Lewis Capaldi",
        src: "music/someone-you-loved.mp3",
        cover: "images/someone-you-loved.jpg"
    },

    {
        title: "Heat Waves",
        artist: "Glass Animals",
        src: "music/heat-waves.mp3",
        cover: "images/heat-waves.jpg"
    },

    {
        title: "Night Changes",
        artist: "One Direction",
        src: "music/night-changes.mp3",
        cover: "images/night-changes.jpg"
    },

    {
        title: "Perfect",
        artist: "Ed Sheeran",
        src: "music/perfect.mp3",
        cover: "images/perfect.jpg"
    },

    {
        title: "Lovely",
        artist: "Billie Eilish & Khalid",
        src: "music/lovely.mp3",
        cover: "images/lovely.jpg"
    },

    {
        title: "Believer",
        artist: "Imagine Dragons",
        src: "music/believer.mp3",
        cover: "images/believer.jpg"
    },

    {
        title: "Counting Stars",
        artist: "OneRepublic",
        src: "music/counting-stars.mp3",
        cover: "images/counting-stars.jpg"
    },

    {
        title: "As It Was",
        artist: "Harry Styles",
        src: "music/as-it-was.mp3",
        cover: "images/as-it-was.jpg"
    },

    {
        title: "See You Again",
        artist: "Wiz Khalifa ft. Charlie Puth",
        src: "music/see-you-again.mp3",
        cover: "images/see-you-again.jpg"
    },

    {
        title: "Love Scenario",
        artist: "iKON",
        src: "music/love-scenario.mp3",
        cover: "images/love-scenario.jpg"
    },

    {
        title: "Blue Bird",
        artist: "Ikimono Gakari",
        src: "music/blue-bird.mp3",
        cover: "images/blue-bird.jpg"
    },

    {
        title: "Way Back Home",
        artist: "SHAUN",
        src: "music/way-back-home.mp3",
        cover: "images/way-back-home.jpg"
    },

    {
        title: "Shinunoga E-Wa",
        artist: "Fujii Kaze",
        src: "music/shinunoga-e-wa.mp3",
        cover: "images/shinunoga-e-wa.jpg"
    },

    {
        title: "Dynamite",
        artist: "BTS",
        src: "music/dynamite.mp3",
        cover: "images/dynamite.jpg"
    },

    {
        title: "Snowman",
        artist: "Sia",
        src: "music/snowman.mp3",
        cover: "images/snowman.jpg"
    }

];

let currentSong = 0;

let isPlaying = false;

const audio = new Audio();

const playBtn = document.getElementById("play");

const nextBtn = document.getElementById("next");

const prevBtn = document.getElementById("prev");

const title = document.getElementById("song-title");

const artist = document.getElementById("artist-name");

const cover = document.getElementById("cover");
cover.style.animationPlayState = "paused";

const cards = document.querySelectorAll(".card");

function loadSong(song){
    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;
    audio.src = song.src;
    updateActiveCard();
}

loadSong(songs[currentSong]);

function playSong(){
    audio.play();
    isPlaying = true;
    playBtn.classList.remove("fa-play");
    playBtn.classList.add("fa-pause");
    cover.style.animationPlayState = "running";
}

function pauseSong(){
    audio.pause();
    isPlaying = false;
    playBtn.classList.remove("fa-pause");
    playBtn.classList.add("fa-play");
    cover.style.animationPlayState = "paused";
}

playBtn.addEventListener("click", () => {
    if(isPlaying){
        pauseSong();
    }
    else{
        playSong();
    }
});

function nextSong(){
    currentSong++;
    if(currentSong >= songs.length){
        currentSong = 0;
    }
    loadSong(songs[currentSong]);
    playSong();
}

function prevSong(){
    currentSong--;
    if(currentSong < 0){
        currentSong = songs.length - 1;
    }
    loadSong(songs[currentSong]);
    playSong();
}

function updateActiveCard(){
    cards.forEach((card) => {
        card.classList.remove("active");
    });
    cards[currentSong].classList.add("active");
}

nextBtn.addEventListener("click", nextSong);

prevBtn.addEventListener("click", prevSong);

cards.forEach((card) => {
    card.addEventListener("click", () => {
        currentSong = Number(card.dataset.index);
        loadSong(songs[currentSong]);
        playSong();
    });
});

const progress = document.querySelector(".progress");

audio.addEventListener("timeupdate", (e) => {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
});

const progressContainer = document.querySelector(".progress-container");

progressContainer.addEventListener("click", (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    audio.currentTime = (clickX / width) * duration;
});

audio.addEventListener("ended", () => {
    playBtn.classList.remove("fa-pause");
    playBtn.classList.add("fa-play");
    isPlaying = false;
});

audio.addEventListener("ended", nextSong);