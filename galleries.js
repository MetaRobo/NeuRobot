(() => {
  "use strict";

  const setupLink = document.getElementById("piper-setup-link");
  const setupDialog = document.getElementById("piper-setup");
  if (setupLink && typeof setupDialog?.showModal === "function") {
    setupLink.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setupDialog.showModal();
    });
    setupDialog.addEventListener("close", () => setupLink.focus({ preventScroll: true }));
  }

  const cards = [...document.querySelectorAll(".rg-card")];
  cards.forEach((card) => {
    const videos = [...card.querySelectorAll("video")];
    const button = card.querySelector(".rg-pair-button");
    const feedback = card.querySelector(".rg-feedback");
    const links = card.querySelector(".rg-file-links");
    let starting = false;

    function refreshLabel() {
      if (videos.some((video) => !video.paused && !video.ended)) {
        button.textContent = "Pause both";
      } else {
        button.textContent = videos.every((video) => video.ended) ? "Replay both" : "Play both";
      }
    }
    for (const video of videos) {
      for (const event of ["play", "pause", "ended"]) video.addEventListener(event, refreshLabel);
    }
    button.hidden = false;
    button.addEventListener("click", async () => {
      if (starting) return;
      if (videos.some((video) => !video.paused && !video.ended)) {
        videos.forEach((video) => video.pause());
        return;
      }
      for (const other of cards) {
        if (other !== card) other.querySelectorAll("video").forEach((video) => video.pause());
      }
      const unfinished = videos.filter((video) => !video.ended);
      const start = unfinished.length ? Math.min(...unfinished.map((video) => video.currentTime)) : 0;
      const toPlay = [];
      for (const video of videos) {
        if (Number.isFinite(video.duration) && start >= video.duration) continue;
        if (Math.abs(video.currentTime - start) > 0.05) video.currentTime = start;
        toPlay.push(video);
      }
      starting = true;
      feedback.textContent = "";
      const outcomes = await Promise.allSettled(toPlay.map((video) => video.play()));
      starting = false;
      if (outcomes.some((outcome) => outcome.status === "rejected" && outcome.reason?.name !== "AbortError")) {
        videos.forEach((video) => video.pause());
        feedback.textContent = "Open a recording below or use its player controls.";
        links.hidden = false;
      }
      refreshLabel();
    });
  });

  const realPicker = document.querySelector(".real-scene-picker");
  if (realPicker && typeof NEUROBOT_MEDIA !== "undefined") {
    cards.forEach((card, index) => {
      card.hidden = index !== 0;
      card.querySelector("header").hidden = true;
    });
    setupScenePicker(realPicker, NEUROBOT_MEDIA.real, (index, previous) => {
      const outgoing = cards[previous];
      for (const video of outgoing.querySelectorAll("video")) {
        video.pause();
        if (video.readyState > 0) video.currentTime = 0;
      }
      outgoing.hidden = true;
      cards[index].hidden = false;
    });
  }

  if (typeof NEUROBOT_MEDIA === "undefined") return;

  for (const carousel of document.querySelectorAll(".dg-carousel")) {
    const clips = NEUROBOT_MEDIA[carousel.dataset.group];
    if (!clips.length) continue;
    const group = carousel.querySelector("h3").textContent.toLowerCase().replaceAll(" ", "-");
    const slides = carousel.querySelectorAll(".dg-slide");
    const nav = carousel.querySelector(".dg-nav");
    const select = nav.querySelector("select");
    const position = nav.querySelector(".dg-position");
    const pages = [];
    let current = 0;

    clips.forEach((clip, index) => {
      let page = pages[pages.length - 1];
      if (!page || page.length === slides.length || clip.category !== clips[page[0]].category) {
        page = [];
        pages.push(page);
      }
      page.push(index);
      if (page.length === 1 || !clip.category) {
        select.add(new Option(clip.category ?? clip.label, String(index)));
      }
    });

    function render(index, selectedClip) {
      current = (index + pages.length) % pages.length;
      const page = pages[current];
      const start = page[0];
      const end = start + page.length;
      select.value = String(selectedClip ?? start);
      position.textContent = (start + 1) + "–" + end + " / " + clips.length;
      slides.forEach((slide, offset) => {
        const video = slide.querySelector("video");
        const clip = clips[page[offset]];
        slide.hidden = !clip;
        if (!clip) {
          video.pause();
          return;
        }
        if (video.getAttribute("src") !== clip.video) {
          video.pause();
          video.poster = clip.video.replace(/\.mp4$/, ".jpg");
          video.src = clip.video;
          video.querySelector("a").href = clip.video;
          video.load();
        }
        video.setAttribute("aria-label", clip.label + ", " + group + " demonstration");
        slide.querySelector("h4").textContent = clip.category ?? clip.label;
      });
    }

    nav.querySelector(".dg-prev").addEventListener("click", () => render(current - 1));
    nav.querySelector(".dg-next").addEventListener("click", () => render(current + 1));
    select.addEventListener("change", () => {
      const selectedClip = Number(select.value);
      render(pages.findIndex(page => page.includes(selectedClip)), selectedClip);
    });
    render(0);
    nav.hidden = false;
  }
})();
