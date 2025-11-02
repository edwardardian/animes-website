document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".recommended-anime-container");
  const leftBtn = document.querySelector(".left-btn");
  const rightBtn = document.querySelector(".right-btn");
  const dropBtnGenre = document.querySelector(".drop-btn-genre");
  const genreDropdown = document.querySelector(".dropdown-content-genre");

  if (!container || !leftBtn || !rightBtn) {
    console.error("Elements not found!");
    return;
  }

  const scrollAmount = 200;

  leftBtn.addEventListener("click", () => {
    container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });

  rightBtn.addEventListener("click", () => {
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });

  // Fetch anime recommendation
  fetch("https://api.jikan.moe/v4/recommendations/anime", {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      const usedImg = new Set();
      let imageCount = 0;

      // Clear the container before appending new items
      container.innerHTML = "";

      data.data.forEach((recommendations) => {
        recommendations.entry.forEach((anime) => {
          const animeUrl = anime.images?.jpg?.image_url;
          const animeTitle = anime.title;

          if (!usedImg.has(animeUrl) && imageCount <= 30) {
            usedImg.add(animeUrl);

            // Create new div wrapper
            const animeItem = document.createElement("div");
            animeItem.classList.add("recommended-anime-item");

            // Create new anime images
            const img = document.createElement("img");
            img.src = animeUrl;
            img.classList.add("image-recommended-anime");

            // Create new anime title
            const title = document.createElement("h3");
            title.textContent = animeTitle;
            title.classList.add("title-recommended-anime-item");

            // Append img and title to div wrapper
            animeItem.appendChild(img);
            animeItem.appendChild(title);

            // Append div to container
            container.appendChild(animeItem);

            imageCount++;
          }
        });
      });
    });
});
