// 1. Put your photo file names here
const albums = {
    "3.0": ["images/dwk3/1.jpg", "images/dwk3/2.jpg", "images/dwk3/3.jpg",
            "images/dwk3/4.jpg", "images/dwk3/5.jpg", "images/dwk3/6.jpg",
            "images/dwk3/7.jpg", "images/dwk3/8.jpg"],
    "2.0": ["images/dwk2/1.jpg", "images/dwk2/2.jpg", "images/dwk2/3.jpg", "images/dwk2/4.jpg",
            "images/dwk2/5.jpg", "images/dwk2/6.jpg", "images/dwk2/7.jpg", "images/dwk2/8.jpg"],
    "1.0": ["images/dwk1/1.jpg", "images/dwk1/2.jpg", "images/dwk1/3.jpg", "images/dwk1/4.jpg",
            "images/dwk1/5.jpg", "images/dwk1/6.jpg", "images/dwk1/7.jpg", "images/dwk1/8.jpg"]
};

const gallery = document.querySelector(".gallery");
const tabs = document.querySelectorAll(".gallery-tabs button");
let current = 0;
let timer;

// Open one image, close the rest
function show(index) {
    const items = gallery.children;
    current = (index + items.length) % items.length;
    [...items].forEach((item, i) => item.classList.toggle("active", i === current));
}

// 2. Move to the next image automatically
function play() {
    clearInterval(timer);
    timer = setInterval(() => show(current + 1), 2500);
}

// 3. Build the strips for the chosen edition
function load(edition) {
    gallery.innerHTML = "";
    albums[edition].forEach((src, i) => {
        const item = document.createElement("div");
        item.className = "gallery-item";
        const img = document.createElement("img");
        img.src = src;
        img.alt = `DWK ${edition} photo ${i + 1}`;
        item.appendChild(img);
        item.addEventListener("pointerenter", (e) => {
            if (e.pointerType !== "mouse") return;
            clearInterval(timer);   // pause while the mouse is on the gallery
            show(i);
        });
        item.addEventListener("click", () => {
            show(i);
            if (!gallery.matches(":hover")) play();
        });
        gallery.appendChild(item);
    });
    tabs.forEach(tab => tab.classList.toggle("active", tab.dataset.edition === edition));
    show(0);
    play();
}

gallery.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") play();
});

tabs.forEach(tab => tab.addEventListener("click", () => load(tab.dataset.edition)));
load("3.0");

// ABOUT VIDEO: click to pause or play
const aboutVideo = document.querySelector(".about-video");

aboutVideo.addEventListener("click", () => {
    if (aboutVideo.paused) {
        aboutVideo.play();
    } else {
        aboutVideo.pause();
    }
});

// PRELOADER
const started = Date.now();
function hidePreloader() {
    // stay at least 2.5s so the animation can be seen
    const wait = Math.max(0, 2500 - (Date.now() - started));
    setTimeout(() => document.getElementById("preloader").classList.add("done"), wait);
}
if (document.readyState === "complete") hidePreloader();
else window.addEventListener("load", hidePreloader);
setTimeout(hidePreloader, 5000);   // don't wait forever on slow data
