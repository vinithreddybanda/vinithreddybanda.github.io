"use strict";

const contributionSummary = document.getElementById("contribution-summary");
const listeningStatus = document.getElementById("listening-status");
const listeningHistory = document.getElementById("listening-history");
const trackDialog = document.getElementById("track-dialog");
const statusUrl = "https://vinith-music-status.vinithreddy08-123.workers.dev/status";
const contributionsUrl = "https://github-contributions-api.jogruber.de/v4/vinithreddybanda?y=all";
const recentTracks = [];

document.getElementById("current-year").textContent = String(new Date().getFullYear());

const themeButton = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
function syncThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeIcon.textContent = dark ? "☼" : "◐";
  themeButton.setAttribute("aria-label", dark ? "Switch to light appearance" : "Switch to dark appearance");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#090a0b" : "#f7f7f8");
}
syncThemeButton();
themeButton.addEventListener("click", function () {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  syncThemeButton();
});

const dockItems = Array.from(document.querySelectorAll(".dock-item"));
const dockIndicator = document.querySelector(".dock-indicator");
function moveDockIndicator(item, animate) {
  if (!item || !dockIndicator) return;
  dockIndicator.style.width = item.offsetWidth + "px";
  dockIndicator.style.transform = "translateX(" + (item.offsetLeft - 5) + "px)";
  if (!animate) dockIndicator.style.transition = "none";
  else dockIndicator.style.removeProperty("transition");
}
function selectDockItem(item, scroll) {
  dockItems.forEach(function (link) {
    const selected = link === item;
    link.classList.toggle("is-active", selected);
    link.setAttribute("aria-selected", String(selected));
  });
  moveDockIndicator(item, true);
  if (scroll) {
    const target = document.querySelector(item.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
dockItems.forEach(function (item) {
  item.addEventListener("click", function (event) {
    event.preventDefault();
    selectDockItem(item, true);
    history.replaceState(null, "", item.getAttribute("href"));
  });
});
const sectionObserver = new IntersectionObserver(function (entries) {
  const visible = entries.filter(function (entry) { return entry.isIntersecting; })
    .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; })[0];
  if (!visible) return;
  const item = dockItems.find(function (link) { return link.getAttribute("href") === "#" + visible.target.id; });
  if (item) selectDockItem(item, false);
}, { rootMargin: "-22% 0px -55% 0px", threshold: [0,.15,.35,.6] });
["top","projects","experience","activity","contact"].forEach(function (id) {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});
window.addEventListener("resize", function () {
  const active = dockItems.find(function (item) { return item.classList.contains("is-active"); });
  moveDockIndicator(active, false);
  requestAnimationFrame(function () { dockIndicator.style.removeProperty("transition"); });
});
moveDockIndicator(dockItems[0], false);
requestAnimationFrame(function () { dockIndicator.style.removeProperty("transition"); });

function trackTitle(track) { return track.title || track.name || "Unknown track"; }
function trackArtist(track) {
  if (track.artist) return track.artist;
  if (Array.isArray(track.artists)) return track.artists.map(function (artist) {
    return typeof artist === "string" ? artist : artist.name;
  }).filter(Boolean).join(", ");
  return "Unknown artist";
}
function trackAlbum(track) { return typeof track.album === "string" ? track.album : track.album && track.album.name || ""; }
function trackArtwork(track) {
  const albumImages = track.album && Array.isArray(track.album.images) ? track.album.images : [];
  const images = Array.isArray(track.images) ? track.images : [];
  return track.image || track.artwork || track.albumArt || track.album_art || track.cover || track.thumbnail ||
    (albumImages[0] && albumImages[0].url) || (images[0] && images[0].url) || "";
}
function trackUrl(track) { return track.url || track.external_urls && track.external_urls.spotify || ""; }
function trackKey(track) { return track.id || trackTitle(track) + "::" + trackArtist(track); }
function showTrack(track) {
  document.getElementById("dialog-track-title").textContent = trackTitle(track);
  document.getElementById("dialog-track-artist").textContent = trackArtist(track);
  document.getElementById("dialog-track-album").textContent = trackAlbum(track);
  const link = document.getElementById("dialog-track-link");
  const url = trackUrl(track);
  if (url) { link.href = url; link.hidden = false; }
  else { link.hidden = true; link.removeAttribute("href"); }
  trackDialog.showModal();
}
function renderTrackHistory() {
  listeningHistory.replaceChildren();
  recentTracks.slice(0,4).forEach(function (track,index) {
    const item = document.createElement("li");
    item.className = "listening-track";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "track-open";
    const artwork = document.createElement("span");
    artwork.className = "track-artwork";
    const imageUrl = trackArtwork(track);
    if (imageUrl) {
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = "";
      image.loading = "lazy";
      image.onerror = function () { image.remove(); artwork.classList.add("has-fallback"); };
      artwork.append(image);
    } else artwork.classList.add("has-fallback");
    if (!artwork.querySelector("img")) {
      const note = document.createElement("span");
      note.className = "track-note-icon";
      note.setAttribute("aria-hidden","true");
      note.textContent = "♫";
      artwork.append(note);
    }
    const details = document.createElement("span");
    details.className = "track-details";
    const title = document.createElement("span");
    title.className = "track-title";
    title.textContent = trackTitle(track);
    const subtitle = document.createElement("span");
    subtitle.className = "track-subtitle";
    subtitle.textContent = [trackArtist(track),trackAlbum(track)].filter(Boolean).join(" · ");
    const indexLabel = document.createElement("span");
    indexLabel.className = "track-index";
    indexLabel.textContent = index === 0 ? "NOW / LAST" : String(index + 1).padStart(2,"0");
    details.append(title,subtitle);
    button.append(artwork,details,indexLabel);
    button.addEventListener("click",function () { showTrack(track); });
    item.append(button);
    listeningHistory.append(item);
  });
}
async function refreshListeningStatus() {
  try {
    const response = await fetch(statusUrl,{cache:"no-store"});
    if (!response.ok) throw new Error("Listening status unavailable");
    const data = await response.json();
    if (data.track) {
      const key = trackKey(data.track);
      const previous = recentTracks.findIndex(function (item) { return trackKey(item) === key; });
      if (previous !== -1) recentTracks.splice(previous,1);
      recentTracks.unshift(data.track);
      recentTracks.length = Math.min(recentTracks.length,4);
    }
    if (data.isPlaying && data.track) listeningStatus.textContent = "Now playing";
    else if (data.track) listeningStatus.textContent = "Last played";
    else listeningStatus.textContent = "Nothing playing right now.";
    renderTrackHistory();
  } catch (error) {
    if (!recentTracks.length) listeningStatus.textContent = "Listening status is currently unavailable.";
  }
}

async function loadContributions() {
  const calendarRoot = document.getElementById("contribution-years");
  try {
    const response = await fetch(contributionsUrl,{cache:"force-cache"});
    if (!response.ok) throw new Error("Contribution data unavailable");
    const data = await response.json();
    const days = Array.isArray(data.contributions) ? data.contributions : [];
    const totals = data.total || {};
    const years = [...new Set(days.map(function (day) { return day.date.slice(0,4); }))].sort().reverse();
    const total = Object.values(totals).reduce(function (sum,value) { return sum + Number(value || 0); },0);
    contributionSummary.textContent = total.toLocaleString() + " contributions across " + years.length + " years.";
    calendarRoot.replaceChildren();
    if (!days.length) throw new Error("No contribution days returned");
    const byYear = new Map();
    days.forEach(function (day) {
      const year = day.date.slice(0,4);
      if (!byYear.has(year)) byYear.set(year,[]);
      byYear.get(year).push(day);
    });
    years.forEach(function (year) {
      const yearDays = byYear.get(year) || [];
      if (!yearDays.length) return;
      const section = document.createElement("section");
      section.className = "contribution-year-block";
      const heading = document.createElement("div");
      heading.className = "contribution-year-heading";
      const yearName = document.createElement("h3");
      yearName.textContent = year;
      const yearCount = Number(totals[year] ?? yearDays.reduce(function (sum,day) { return sum + Number(day.count || 0); },0));
      const yearTotal = document.createElement("span");
      yearTotal.textContent = yearCount.toLocaleString() + (yearCount === 1 ? " contribution" : " contributions");
      heading.append(yearName,yearTotal);
      const calendar = document.createElement("div");
      calendar.className = "contribution-year-calendar";
      const weekdayLabels = document.createElement("div");
      weekdayLabels.className = "contribution-weekday-labels";
      ["Mon","","Wed","","Fri","",""].forEach(function (day) {
        const label = document.createElement("span");
        label.textContent = day;
        weekdayLabels.append(label);
      });
      const scroll = document.createElement("div");
      scroll.className = "contribution-scroll";
      const gridWrap = document.createElement("div");
      gridWrap.className = "contribution-grid-wrap";
      const monthLabels = document.createElement("div");
      monthLabels.className = "contribution-months";
      const grid = document.createElement("ol");
      grid.className = "contributions-grid";
      grid.setAttribute("aria-label",year + " GitHub contributions by day");
      const start = new Date(Date.UTC(Number(year),0,1));
      const end = new Date(Date.UTC(Number(year),11,31));
      const startOffset = (start.getUTCDay() + 6) % 7;
      const dayCount = Math.round((end - start) / 86400000) + 1;
      const weekCount = Math.ceil((startOffset + dayCount) / 7);
      grid.style.setProperty("--week-count",String(weekCount));
      monthLabels.style.setProperty("--week-count",String(weekCount));
      const dayMap = new Map(yearDays.map(function (day) { return [day.date,day]; }));
      for (let dayIndex=0;dayIndex<dayCount;dayIndex+=1) {
        const date = new Date(start.getTime() + dayIndex * 86400000);
        const dateString = date.toISOString().slice(0,10);
        const column = Math.floor((startOffset + dayIndex) / 7) + 1;
        const row = ((startOffset + dayIndex) % 7) + 1;
        const record = dayMap.get(dateString) || {count:0,level:0};
        const cell = document.createElement("li");
        cell.dataset.level = String(Math.max(0,Math.min(4,Number(record.level) || 0)));
        cell.style.gridColumn = String(column);
        cell.style.gridRow = String(row);
        cell.title = dateString + ": " + Number(record.count || 0) + (Number(record.count || 0) === 1 ? " contribution" : " contributions");
        cell.setAttribute("aria-label",cell.title);
        grid.append(cell);
      }
      for (let month=0;month<12;month+=1) {
        const date = new Date(Date.UTC(Number(year),month,1));
        const dayIndex = Math.round((date - start) / 86400000);
        const week = Math.floor((startOffset + dayIndex) / 7) + 1;
        const label = document.createElement("span");
        label.textContent = date.toLocaleDateString("en",{month:"short",timeZone:"UTC"});
        label.style.gridColumn = String(week);
        monthLabels.append(label);
      }
      gridWrap.append(monthLabels,grid);
      scroll.append(gridWrap);
      calendar.append(weekdayLabels,scroll);
      section.append(heading,calendar);
      calendarRoot.append(section);
    });
  } catch (error) {
    contributionSummary.textContent = "GitHub contribution activity is currently unavailable.";
  }
}
loadContributions();
refreshListeningStatus();
window.setInterval(function () {
  if (document.visibilityState === "visible") refreshListeningStatus();
},30000);
window.addEventListener("focus",refreshListeningStatus);
document.addEventListener("visibilitychange",function () {
  if (document.visibilityState === "visible") refreshListeningStatus();
});
