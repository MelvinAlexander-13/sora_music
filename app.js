//==============================
// SONARA PLAYER
//==============================

const tracks = [
    {
        title: "La Forma En Que Me Miras",
        artist: "Ozuna",
        src: "./La Forma En Que Me Miras (320) (1).mp3",
        fixed: true
    },
    {
        title: "Send Me On My Way",
        artist: "Rusted Root",
        src: "./Send Me On My Way - 128.mp3",
        fixed: true
    }
];

let currentTrack = 0;
let isShuffle = false;
let isRepeat = false;

//==============================
// ELEMENTOS
//==============================

const audio = document.getElementById("audio-el");

const playerTitle = document.getElementById("player-title");
const playerArtist = document.getElementById("player-artist");

const playBtn = document.getElementById("play-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

const shuffleBtn = document.getElementById("shuffle-btn");
const repeatBtn = document.getElementById("repeat-btn");

const playlistList = document.getElementById("playlist-list");
const trackGrid = document.getElementById("track-grid");

const volumeSlider = document.getElementById("volume-slider");

const searchInput = document.getElementById("search-input");
const fileInput = document.getElementById("file-input");

const timeCurrent = document.getElementById("time-current");
const timeDuration = document.getElementById("time-duration");

//==============================

function formatTime(sec){

    if(isNaN(sec)) return "0:00";

    const min=Math.floor(sec/60);

    const seg=Math.floor(sec%60);

    return min+":"+(seg<10?"0":"")+seg;

}

//==============================

function loadTrack(index){

    currentTrack=index;

    audio.src=tracks[index].src;

    playerTitle.textContent=tracks[index].title;

    playerArtist.textContent=tracks[index].artist;

    renderPlaylist(searchInput.value);

}

//==============================

function playPause(){

    if(audio.paused){

        audio.play();

        playBtn.innerHTML="⏸";

    }else{

        audio.pause();

        playBtn.innerHTML="▶";

    }

}

//==============================

function nextTrack(){

    if(isShuffle){

        currentTrack=Math.floor(Math.random()*tracks.length);

    }else{

        currentTrack++;

        if(currentTrack>=tracks.length){

            currentTrack=0;

        }

    }

    loadTrack(currentTrack);

    audio.play();

}

//==============================

function prevTrack(){

    currentTrack--;

    if(currentTrack<0){

        currentTrack=tracks.length-1;

    }

    loadTrack(currentTrack);

    audio.play();

}

//==============================

function renderPlaylist(filter=""){

    playlistList.innerHTML="";

    trackGrid.innerHTML="";

    const txt=filter.toLowerCase();

    tracks.forEach((track,index)=>{

        if(
            !track.title.toLowerCase().includes(txt) &&
            !track.artist.toLowerCase().includes(txt)
        ){
            return;
        }

        const li=document.createElement("li");

        li.textContent=track.title;

        if(index===currentTrack){

            li.style.color="#fff";

            li.style.fontWeight="bold";

        }

        li.onclick=()=>{

            loadTrack(index);

            audio.play();

        };

        playlistList.appendChild(li);

        const card=document.createElement("div");

        card.className="track-card";

        if(index===currentTrack){

            card.classList.add("is-playing");

        }

        card.innerHTML=`
        <button class="delete-btn">✖</button>

        <div class="track-art">🎵</div>

        <p class="track-title">${track.title}</p>

        <p class="track-artist">${track.artist}</p>
        `;
                // Eliminar solo canciones agregadas
        const deleteBtn = card.querySelector(".delete-btn");

        if(track.fixed){

            deleteBtn.style.display="none";

        }else{

            deleteBtn.onclick=(e)=>{

                e.stopPropagation();

                if(index===currentTrack){

                    audio.pause();

                    playBtn.innerHTML="▶";

                }

                tracks.splice(index,1);

                if(currentTrack>=tracks.length){

                    currentTrack=0;

                }

                renderPlaylist(searchInput.value);

                if(tracks.length>0){

                    loadTrack(currentTrack);

                }

            };

        }

        card.onclick=()=>{

            loadTrack(index);

            audio.play();

            playBtn.innerHTML="⏸";

        };

        trackGrid.appendChild(card);

    });

}

//==============================
// BUSCADOR
//==============================

searchInput.addEventListener("input",()=>{

    renderPlaylist(searchInput.value);

});

//==============================
// AGREGAR MÚSICA
//==============================

fileInput.addEventListener("change",(e)=>{

    [...e.target.files].forEach(file=>{

        if(!file.type.startsWith("audio")) return;

        tracks.push({

            title:file.name.replace(/\.[^/.]+$/,""),

            artist:"Archivo local",

            src:URL.createObjectURL(file),

            fixed:false

        });

    });

    renderPlaylist(searchInput.value);

});

//==============================
// BOTONES
//==============================

playBtn.onclick=playPause;

nextBtn.onclick=nextTrack;

prevBtn.onclick=prevTrack;

shuffleBtn.onclick=()=>{

    isShuffle=!isShuffle;

    shuffleBtn.classList.toggle("is-active");

};

repeatBtn.onclick=()=>{

    isRepeat=!isRepeat;

    repeatBtn.classList.toggle("is-active");

};

volumeSlider.oninput=()=>{

    audio.volume=volumeSlider.value/100;

};

//==============================
// TIEMPO
//==============================

audio.addEventListener("loadedmetadata",()=>{

    timeDuration.textContent=formatTime(audio.duration);

});

audio.addEventListener("timeupdate",()=>{

    timeCurrent.textContent=formatTime(audio.currentTime);

});

//==============================
// FIN DE CANCIÓN
//==============================

audio.addEventListener("ended",()=>{

    if(isRepeat){

        audio.currentTime=0;

        audio.play();

        return;

    }

    nextTrack();

});

//==============================
// INICIO
//==============================

window.onload=()=>{

    audio.volume=0.8;

    renderPlaylist();

    loadTrack(0);

};

//==============================
// SERVICE WORKER
//==============================

if("serviceWorker" in navigator){

    navigator.serviceWorker.register("./sw.js");

}