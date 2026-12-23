const contributionSummary = document.getElementById("contribution-summary");
const contributionList = document.getElementById("contribution-list");
const listeningStatus = document.getElementById("listening-status");
const listeningHistory = document.getElementById("listening-history");
const trackDialog = document.getElementById("track-dialog");
const statusUrl = "https://vinith-music-status.vinithreddy08-123.workers.dev/status";
const contributionsUrl = "https://github-contributions-api.jogruber.de/v4/vinithreddybanda?y=all";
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
    item.className = "listening-track";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "track-open";
    const artwork = document.createElement("span");
    artwork.className = "track-artwork";
    const imageUrl = track.image || track.artwork || track.albumArt || track.album_art || track.cover || track.thumbnail;
    if (imageUrl) {
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = "";
      image.loading = "lazy";
      image.onerror = function () { image.remove(); artwork.classList.add("has-fallback"); };
      artwork.append(image);
    } else {
      artwork.classList.add("has-fallback");
    }
    if (!artwork.querySelector("img")) {
      const note = document.createElement("span");
      note.className = "track-note-icon";
      note.setAttribute("aria-hidden", "true");
      note.textContent = "♫";
      artwork.append(note);
    }
    const details = document.createElement("span");
    details.className = "track-details";
    const title = document.createElement("span");
    title.className = "track-title";
    title.textContent = track.title || "Unknown track";
    const subtitle = document.createElement("span");
    subtitle.className = "track-subtitle";
    subtitle.textContent = [track.artist || "Unknown artist", track.album].filter(Boolean).join(" · ");
    const indexLabel = document.createElement("span");
    indexLabel.className = "track-index";
    indexLabel.textContent = index === 0 ? "NOW / LAST" : String(index + 1).padStart(2, "0");
    details.append(title, subtitle);
    button.append(artwork, details, indexLabel);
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
    const response = await fetch(contributionsUrl, { cache: "force-cache" });
    if (!response.ok) throw new Error("Contribution data unavailable");
    const data = await response.json();
    const days = Array.isArray(data.contributions) ? data.contributions : [];
    const totals = data.total || {};
    const total = Object.values(totals).reduce(function (sum, value) { return sum + Number(value || 0); }, 0);
    contributionSummary.textContent = total.toLocaleString() + " contributions across " + Object.keys(totals).length + " years.";
    contributionList.replaceChildren();
    const months = document.getElementById("contribution-months");
    const yearLegend = document.getElementById("contribution-years");
    months.replaceChildren();
    yearLegend.replaceChildren();

    if (!days.length) throw new Error("No contribution days returned");
    const firstDate = new Date(days[0].date + "T00:00:00");
    const offset = (firstDate.getDay() + 6) % 7;
    const weekCount = Math.ceil((offset + days.length) / 7);
    contributionList.style.setProperty("--week-count", String(weekCount));

    const monthPositions = new Map();
    const yearTotals = new Map();
    days.forEach(function (day, index) {
      const date = new Date(day.date + "T00:00:00");
      const week = Math.floor((offset + index) / 7) + 1;
      const monthKey = date.getFullYear() + "-" + date.getMonth();
      if (date.getDate() === 1 || index === 0) {
        if (!monthPositions.has(monthKey)) monthPositions.set(monthKey, { label: date.toLocaleDateString("en", { month: "short" }), week: week });
      }
      const year = String(date.getFullYear());
      yearTotals.set(year, (yearTotals.get(year) || 0) + Number(day.count || 0));
      const item = document.createElement("li");
      const level = Number.isInteger(day.level) ? day.level : day.count === 0 ? 0 : day.count < 3 ? 1 : day.count < 6 ? 2 : day.count < 10 ? 3 : 4;
      item.dataset.level = String(Math.max(0, Math.min(4, level)));
      item.style.gridColumn = String(week);
      item.style.gridRow = String(((offset + index) % 7) + 1);
      item.title = day.date + ": " + day.count + (day.count === 1 ? " contribution" : " contributions");
      item.setAttribute("aria-label", item.title);
      contributionList.append(item);
    });

    monthPositions.forEach(function (month) {
      const label = document.createElement("span");
      label.textContent = month.label;
      label.style.gridColumn = String(month.week);
      months.append(label);
    });
    yearTotals.forEach(function (count, year) {
      const label = document.createElement("span");
      label.className = "contribution-year";
      const name = document.createElement("strong");
      name.textContent = year;
      const value = document.createElement("span");
      value.textContent = count.toLocaleString();
      label.append(name, value);
      yearLegend.append(label);
    });
    if (months.lastElementChild) months.lastElementChild.style.gridColumnEnd = "span 2";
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
