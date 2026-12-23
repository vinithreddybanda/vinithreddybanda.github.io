const contributionSummary = document.getElementById("contribution-summary");
const contributionList = document.getElementById("contribution-list");
const listeningStatus = document.getElementById("listening-status");
const listeningHistory = document.getElementById("listening-history");
const trackDialog = document.getElementById("track-dialog");
const statusUrl = "https://vinith-music-status.vinithreddy08-123.workers.dev/status";
const contributionsUrl = "https://github-contributions-api.jogruber.de/v4/vinithreddybanda?y=last";
const recentTracks = [];

document.getElementById("current-year").textContent = String(new Date().getFullYear());

function trackKey(track) {
  return track.id || track.title + "::" + track.artist;
}

function showTrack(track) {
  document.getElementById("dialog-track-title").textContent = track.title || "Unknown track";
  document.getElementById("dialog-track-artist").textContent = track.artist || "";
  document.getElementById("dialog-track-album").textContent = track.album || "";
  const link = document.getElementById("dialog-track-link");
  if (track.url) {
    link.href = track.url;
    link.hidden = false;
  } else {
    link.hidden = true;
    link.removeAttribute("href");
  }
  trackDialog.showModal();
}

function renderTrackHistory() {
  listeningHistory.replaceChildren();
  recentTracks.slice(0, 4).forEach(function (track, index) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = (index === 0 ? "Latest: " : "Earlier: ") + track.title + " — " + track.artist;
    button.addEventListener("click", function () { showTrack(track); });
    item.append(button);
    listeningHistory.append(item);
  });
}

async function refreshListeningStatus() {
  try {
    const response = await fetch(statusUrl, { cache: "no-store" });
    if (!response.ok) throw new Error("Listening status unavailable");
    const data = await response.json();
    if (data.track) {
      const key = trackKey(data.track);
      const previous = recentTracks.findIndex(function (item) { return trackKey(item) === key; });
      if (previous !== -1) recentTracks.splice(previous, 1);
      recentTracks.unshift(data.track);
      recentTracks.length = Math.min(recentTracks.length, 4);
    }
    if (data.isPlaying && data.track) {
      listeningStatus.textContent = "Now playing: " + data.track.title + " — " + data.track.artist;
    } else if (data.track) {
      listeningStatus.textContent = "Last played: " + data.track.title + " — " + data.track.artist;
    } else {
      listeningStatus.textContent = "Nothing playing right now.";
    }
    renderTrackHistory();
  } catch (error) {
    if (!recentTracks.length) listeningStatus.textContent = "Listening status is currently unavailable.";
  }
}

async function loadContributions() {
  try {
    const response = await fetch(contributionsUrl, { cache: "no-store" });
    if (!response.ok) throw new Error("Contribution data unavailable");
    const data = await response.json();
    const days = Array.isArray(data.contributions) ? data.contributions : [];
    const total = days.reduce(function (sum, day) { return sum + Number(day.count || 0); }, 0);
    contributionSummary.textContent = total.toLocaleString() + " GitHub contributions in the last year.";
    const activeDays = days.filter(function (day) { return day.count > 0; }).slice(-20).reverse();
    contributionList.replaceChildren();
    activeDays.forEach(function (day) {
      const item = document.createElement("li");
      item.textContent = day.date + ": " + day.count + (day.count === 1 ? " contribution" : " contributions");
      contributionList.append(item);
    });
    if (!activeDays.length) contributionSummary.textContent += " No active days were returned.";
  } catch (error) {
    contributionSummary.textContent = "GitHub contribution activity is currently unavailable.";
  }
}

loadContributions();
refreshListeningStatus();
window.setInterval(function () {
  if (document.visibilityState === "visible") refreshListeningStatus();
}, 30000);
window.addEventListener("focus", refreshListeningStatus);
document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible") refreshListeningStatus();
});
