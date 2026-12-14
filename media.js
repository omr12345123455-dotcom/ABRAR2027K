const mediaUploader = document.getElementById("media-uploader");
const photoInput = document.getElementById("media-photos");
const songInput = document.getElementById("media-songs");
const videoInput = document.getElementById("media-videos");
const mediaStatus = document.getElementById("media-status");
const photosGrid = document.getElementById("media-photos-grid");
const songsList = document.getElementById("media-songs-list");
const videosGrid = document.getElementById("media-videos-grid");

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

async function compressPhoto(file) {
  const source = await readFile(file);
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onerror = () => reject(new Error("Invalid photo"));
    image.onload = () => {
      const maxSize = 1600;
      const scale = Math.min(1, maxSize / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) {
        reject(new Error("Canvas unavailable"));
        return;
      }
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    image.src = source;
  });
}

function renderMedia(payload) {
  photosGrid.replaceChildren();
  (payload.photos || []).forEach((photo, index) => {
    const figure = document.createElement("figure");
    figure.className = "media-photo-card";
    const image = document.createElement("img");
    image.src = photo;
    image.alt = `ذكرى لأبرار وزعمران ${index + 1}`;
    figure.append(image);
    photosGrid.append(figure);
  });

  songsList.replaceChildren();
  (payload.songs || []).forEach((song, index) => {
    const item = document.createElement("div");
    item.className = "media-song-card";
    const label = document.createElement("p");
    label.textContent = `أغنيتنا ${index + 1}`;
    const audio = document.createElement("audio");
    audio.src = song;
    audio.controls = true;
    item.append(label, audio);
    songsList.append(item);
  });

  videosGrid.replaceChildren();
  (payload.videos || []).forEach((video, index) => {
    const item = document.createElement("figure");
    item.className = "media-video-card";
    const player = document.createElement("video");
    player.src = video;
    player.controls = true;
    player.playsInline = true;
    const caption = document.createElement("figcaption");
    caption.textContent = `فيديو حكايتنا ${index + 1}`;
    item.append(player, caption);
    videosGrid.append(item);
  });
}

async function loadMedia() {
  try {
    const response = await fetch("/api/love-media");
    if (response.ok) {
      const payload = await response.json();
      const uploadedVideos = Array.isArray(payload.videos) ? payload.videos : [];
      renderMedia({
        photos: Array.isArray(payload.photos) ? payload.photos : [],
        songs: Array.isArray(payload.songs) ? payload.songs : [],
        videos: uploadedVideos
      });
      return;
    }
    renderMedia({ photos: [], songs: [], videos: [] });
  } catch (error) {
    try {
      const stored = localStorage.getItem("abrar-love-media-v1");
      if (stored) renderMedia(JSON.parse(stored));
      else renderMedia({ photos: [], songs: [], videos: [] });
    } catch (storageError) {
      console.error("Could not load love media.", storageError);
    }
  }
}

mediaUploader.addEventListener("submit", async (event) => {
  event.preventDefault();
  const photos = Array.from(photoInput.files).slice(0, 6);
  const songs = Array.from(songInput.files).slice(0, 6);
  const videos = Array.from(videoInput.files).slice(0, 6);
  if (!photos.length && !songs.length && !videos.length) {
    mediaStatus.textContent = "اختاري صورًا أو أغانيًا أو فيديوهات أولًا.";
    mediaStatus.dataset.error = "true";
    return;
  }
  if (photos.length + songs.length + videos.length > 6) {
    mediaStatus.textContent = "يمكن حفظ ست ملفات فقط في المرة الواحدة.";
    mediaStatus.dataset.error = "true";
    return;
  }

  mediaStatus.textContent = "عم نحفظ ذكرياتكم وأغانيكم…";
  mediaStatus.dataset.error = "false";
  let compressedPhotos = [];
  let encodedSongs = [];
  let encodedVideos = [];
  try {
    compressedPhotos = await Promise.all(photos.map(compressPhoto));
    encodedSongs = await Promise.all(songs.map(readFile));
    encodedVideos = await Promise.all(videos.map(readFile));
    const response = await fetch("/api/love-media", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photos: compressedPhotos, songs: encodedSongs, videos: encodedVideos })
    });
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    renderMedia({ photos: compressedPhotos, songs: encodedSongs, videos: encodedVideos });
    mediaStatus.textContent = "تم حفظ الصور والأغاني والفيديوهات على الموقع 🤍";
  } catch (error) {
    try {
      const payload = { photos: compressedPhotos, songs: encodedSongs, videos: encodedVideos };
      localStorage.setItem("abrar-love-media-v1", JSON.stringify(payload));
      renderMedia(payload);
      mediaStatus.textContent = "تم حفظ الوسائط على هذا الجهاز 🤍";
      mediaStatus.dataset.error = "false";
    } catch (storageError) {
      console.error("Could not save love media.", storageError);
      mediaStatus.textContent = "تعذّر الحفظ. اختاري ملفات أصغر وحاولي مرة ثانية.";
      mediaStatus.dataset.error = "true";
    }
  }
});

loadMedia();
