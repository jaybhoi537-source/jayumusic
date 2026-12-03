// ===== SELECT ELEMENTS =====
const audio = document.getElementById("mainaudio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const likeBtn = document.getElementById("like");
const cover = document.getElementById("cover");
const songTitle = document.getElementById("song-title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const searchInput = document.getElementById("search");

// ===== SONGS DATA - Same order as your cards =====
const songs = [
  // ===== PUNJABI - Home me 1 to 4 =====
  { title: "Mere Yaar", artist: "Diljit Dosanjh", cover: "https://picsum.photos/200?random=11", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Punjabi Love", artist: "Guru Randhawa", cover: "https://picsum.photos/200?random=12", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "High Rated Beats", artist: "Guru Randhawa", cover: "https://picsum.photos/200?random=13", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { title: "Punjabi Sad", artist: "Sidhu Moose Wala", cover: "https://picsum.photos/200?random=14", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },

  // ===== GUJARATI - Home me 5 to 8 =====
  { title: "Gujarati Hits", artist: "Aditya Gadhvi", cover: "https://picsum.photos/200?random=21", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
  { title: "Garba Queen", artist: "Kinjal Dave", cover: "https://picsum.photos/200?random=22", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
  { title: "Gujarati Folk", artist: "Jignesh Barot", cover: "https://picsum.photos/200?random=23", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
  { title: "Gujarati Love", artist: "Jignesh Barot", cover: "https://picsum.photos/200?random=24", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },

  // ===== HINDI - Home me 9 to 12 =====
  { title: "Tere Bina", artist: "Arijit Singh", cover: "https://picsum.photos/200?random=31", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
  { title: "Raabta", artist: "Arijit Singh", cover: "https://picsum.photos/200?random=32", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
  { title: "Tum Se Hi", artist: "Mohit Chauhan", cover: "https://picsum.photos/200?random=33", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3" },
  { title: "90s Classics", artist: "Kumar Sanu", cover: "https://picsum.photos/200?random=34", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },

  // ===== ENGLISH - Home me 13 to 16 =====
  { title: "Shape Of You", artist: "Ed Sheeran", cover: "https://picsum.photos/200?random=41", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3" },
  { title: "Perfect", artist: "Ed Sheeran", cover: "https://picsum.photos/200?random=42", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3" },
  { title: "Blinding Lights", artist: "The Weeknd", cover: "https://picsum.photos/200?random=43", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3" },
  { title: "English Chill", artist: "Dua Lipa", cover: "https://picsum.photos/200?random=44", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3" },

  // ===== HARYANVI - Home me 17 to 18 =====
  { title: "52 Gaj Ka Daman", artist: "Renuka Panwar", cover: "https://picsum.photos/200?random=51", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Haryanvi Dance", artist: "Masoom Sharma", cover: "https://picsum.photos/200?random=52", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
];

let currentIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

// ===== FUNCTIONS =====
function loadSong(index) {
  const song = songs[index];
  audio.src = song.src;
  songTitle.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  // Highlight active card
  document.querySelectorAll(".music-card").forEach((c, i) => {
    c.style.border = (i === index) ? "2px solid #1ed760" : "none";
  });
}

function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸️";
}
function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶️";
}
function formatTime(sec) {
  if (isNaN(sec)) return "0:00";
  let m = Math.floor(sec / 60);
  let s = Math.floor(sec % 60);
  return m + ":" + (s < 10 ? "0" + s : s);
}

// ===== PLAYER CONTROLS =====
playBtn.addEventListener("click", () => {
  if (audio.src === "") loadSong(0);
  isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener("click", () => {
  if (isShuffle) {
    currentIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentIndex = (currentIndex + 1) % songs.length;
  }
  loadSong(currentIndex);
  playSong();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  playSong();
});

shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.style.color = isShuffle ? "#1ed760" : "#bbb";
});

repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  audio.loop = isRepeat;
  repeatBtn.style.color = isRepeat ? "#1ed760" : "#bbb";
});

likeBtn.addEventListener("click", () => {
  likeBtn.textContent = likeBtn.textContent === "♡" ? "♥" : "♡";
  likeBtn.style.color = likeBtn.textContent === "♥" ? "#1ed760" : "#1ed760";
});

// ===== PROGRESS BAR =====
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

audio.addEventListener("ended", () => {
  if (!isRepeat) nextBtn.click();
});

// ===== VOLUME =====
audio.volume = 0.7;
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});
// Card click to play - Works on ALL pages
document.querySelectorAll(".music-card").forEach((card) => {
  card.addEventListener("click", () => {
    let cardTitle = card.querySelector("h3").textContent.trim();
    // Title se song dhoondho
    let foundIndex = songs.findIndex(s => s.title.toLowerCase() === cardTitle.toLowerCase());
    // Agar title exact na mile, to first word se match karo
    if (foundIndex === -1) {
      foundIndex = songs.findIndex(s => cardTitle.toLowerCase().includes(s.title.toLowerCase().split(" ")[0]));
    }
    if (foundIndex === -1) foundIndex = 0;
    currentIndex = foundIndex;
    loadSong(currentIndex);
    playSong();
  });
});

// ===== SEARCH =====
searchInput.addEventListener("input", () => {
  let val = searchInput.value.toLowerCase().trim();
  document.querySelectorAll(".music-card").forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(val) ? "block" : "none";
  });
  // Hide empty sections
  document.querySelectorAll(".music-section").forEach(sec => {
    let visible = [...sec.querySelectorAll(".music-card")].some(c => c.style.display !== "none");
    sec.style.display = visible ? "block" : "none";
  });
});

// ===== CATEGORY CLICK -> SCROLL TO SECTION =====
document.querySelectorAll(".category").forEach(cat => {
  cat.addEventListener("click", () => {
    let name = cat.textContent.trim().toLowerCase();
    // Bollywood has no section, show alert
    if (name === "bollywood") {
      alert("Bollywood section coming soon!");
      return;
    }
    document.querySelectorAll(".music-section").forEach(sec => {
      if (sec.textContent.toLowerCase().includes(name)) {
        sec.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});

// ===== SIDEBAR CLICK =====
document.querySelectorAll(".sidebar li").forEach(li => {
  li.addEventListener("click", () => {
    document.querySelectorAll(".sidebar li").forEach(x => x.classList.remove("active"));
    li.classList.add("active");
    if (li.textContent.includes("Library")) alert("Open library.html page");
    if (li.textContent.includes("Liked")) alert("Liked Songs page coming soon!");
  });
});

document.querySelectorAll(".sidebar p").forEach(p => {
  p.addEventListener("click", () => {
    searchInput.value = p.textContent;
    searchInput.dispatchEvent(new Event("input"));
  });
});

// ===== SHOW ALL =====
document.querySelectorAll(".section-heading a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Show all - Full list coming soon!");
  });
});

// ===== LOGIN =====
document.querySelector(".login").addEventListener("click", () => {
  alert("Login page coming soon!");
});

// ===== INIT =====
loadSong(0);