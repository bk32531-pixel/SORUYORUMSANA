// 🎵 Müzik
const audio = document.createElement("audio");
audio.src = "https://raw.githubusercontent.com/bk32531-pixel/site/f6fecd5df7977fd1c845e7a3b3ddc25542eac206/Ate-Diger-Yarim-69.mp3";
audio.loop = true;

let isPlaying = false;
const musicBtn = document.getElementById("music-toggle");

musicBtn.addEventListener("click", async () => {
  try {
    if (isPlaying) {
      audio.pause();
      musicBtn.textContent = "🔇";
    } else {
      await audio.play(); // 🔥 önemli
      musicBtn.textContent = "🔊";
    }
    isPlaying = !isPlaying;
  } catch (err) {
    alert("Tarayıcı müziği engelledi 😢\nButona tekrar bas.");
    console.error(err);
  }
});