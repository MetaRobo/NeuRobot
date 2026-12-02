(() => {
  "use strict";

  const section = document.getElementById("evolution");
  if (!section) return;

  function setupPairPlayback(pair) {
    const videos = [...pair.querySelectorAll("video")];
    const playButton = pair.querySelector(".evo-pair-play");
    const note = pair.querySelector(".evo-play-note");
    let playRequest = 0;

    function updateButton() {
      if (videos.some(video => !video.paused && !video.ended)) {
        playButton.textContent = "Pause both";
      } else {
        playButton.textContent = videos.every(video => video.ended) ? "Replay both" : "Play both";
      }
    }

    videos.forEach(video => {
      ["play", "pause", "ended"].forEach(event => video.addEventListener(event, updateButton));
    });
    playButton.addEventListener("click", async () => {
      const request = ++playRequest;
      note.textContent = "";
      if (videos.some(video => !video.paused && !video.ended)) {
        videos.forEach(video => video.pause());
        return;
      }
      const time = videos.some(video => video.ended) ? 0 : Math.min(...videos.map(video => video.currentTime));
      videos.forEach(video => {
        if (Math.abs(video.currentTime - time) > 0.04) video.currentTime = time;
      });
      const outcomes = await Promise.allSettled(videos.map(video => video.play()));
      if (request !== playRequest) return;
      if (outcomes.some(outcome => outcome.status === "rejected")) {
        videos.forEach(video => video.pause());
        note.textContent = "Use the controls on each video to play this pair.";
      }
      updateButton();
    });
    playButton.hidden = false;

    return function resetPlayback() {
      playRequest++;
      for (const video of videos) {
        video.pause();
        if (video.readyState > 0) video.currentTime = 0;
      }
      note.textContent = "";
      updateButton();
    };
  }

  const scenePair = section.querySelector("#evo-pair");
  const resetScenePlayback = setupPairPlayback(scenePair);
  const openEnded = section.querySelector("#open-ended-instructions");
  const cases = [...openEnded.querySelectorAll(".evo-example")];
  const resetCasePlayback = cases.map((pair, index) => {
    pair.hidden = index !== 0;
    return setupPairPlayback(pair);
  });
  setupScenePicker(openEnded.querySelector(".evo-picker"), cases, (index, previous) => {
    resetCasePlayback[previous]();
    cases[previous].hidden = true;
    cases[index].hidden = false;
  });

  if (typeof NEUROBOT_MEDIA === "undefined") return;
  const tasks = NEUROBOT_MEDIA.simulation;
  const videos = scenePair.querySelectorAll("[data-evo-policy]");
  setupScenePicker(section.querySelector("#simulation-scene-picker"), tasks, index => {
    const task = tasks[index];
    resetScenePlayback();
    for (const video of videos) {
      const policy = video.dataset.evoPolicy;
      const name = policy === "base" ? "OpenVLA failed attempt" : "NeuRobot successful attempt";
      video.src = task[policy];
      video.poster = task[policy].replace(/\.mp4$/, ".jpg");
      video.setAttribute("aria-label", name + ", " + task.label);
      video.load();
    }
  });
  section.querySelector(".evo-fallback").hidden = true;
})();
