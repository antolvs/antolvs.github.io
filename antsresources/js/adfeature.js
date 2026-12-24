(function () {
    var ADS = [
         {
             image: "antsresources/images/ads/maggiead.png",
             link: "https://maggiebradford.carrd.co/",
             label: "Author Maggie Bradford",
             description: "A talented writer and author who specializes in stories of loving and caring. Check out her most recent book, False Start!",
         },
         {
            image: "antsresources/images/ads/daviad.png",
            link: "https://msha.ke/davionnemusic",
            label: "DaVionne Music",
            description: "3x grammy nominated RnB artist. Davi makes beautiful music, check out her latest single \"Can't Do It\" now!"
         },
         {
            image: "antsresources/images/ads/chloead.png",
            link: "https://beacons.ai/chloewritescifi",
            label: "Chloe Writes Sci-Fi",
            description: "Engineer, worldbuilder, and writer. We're going beyond fantasy here. This is science to the max."
         },
    ];

    var HEADER = "You are traveling to another dimension...";
    var BUTTON = "Take me there";
    var ROTATE_MS = 10000;
    var FADE_MS = 400;
    var CROSSFADE_MS = 1000;

    var slots = document.querySelectorAll(".ad-slot");
    if (!slots.length || !ADS.length) return;

    var current = Math.floor(Math.random() * ADS.length);

    function el(tag, className, text) {
        var n = document.createElement(tag);
        if (className) n.className = className;
        if (text != null) n.textContent = text;
        return n;
    }

    // Popup
    var modal = el("div", "ad-modal");
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "ad-modal-title");

    var card = el("div", "ad-modal-card");
    var closeBtn = el("button", "ad-modal-close", "\u2715");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close");

    var title = el("h2", "ad-modal-title", HEADER);
    title.id = "ad-modal-title";

    var row = el("div", "ad-modal-row");
    var text = el("div", "ad-modal-text");
    var desc = el("p", "ad-modal-desc");
    var go = el("a", "ad-modal-go", BUTTON);
    text.append(desc, go);

    var mImg = el("img", "ad-modal-img");

    row.append(mImg, text);
    card.append(closeBtn, title, row);
    modal.appendChild(card);
    document.body.appendChild(modal);

    // Put an ad's picture, description and link into the popup
    function fillPopup(ad) {
        desc.textContent = ad.description || "";
        go.href = ad.link;
        mImg.src = ad.image;
        mImg.alt = ad.label || "";
    }

    // Lock page scroll while the popup is open without the page jumping sideways
    function lockScroll() {
        var sbw = window.innerWidth - document.documentElement.clientWidth;
        if (sbw > 0) {
            if (window.CSS && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) {
                document.documentElement.style.scrollbarGutter = "stable";
            } else {
                document.body.style.paddingRight = sbw + "px";
            }
        }
        document.body.style.overflow = "hidden";
    }
    function unlockScroll() {
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";
        document.documentElement.style.scrollbarGutter = "";
    }

    var lastFocus = null;
    var hideTimer = null;

    // The whole popup fades in and out with everything already in place.
    function openAd(opener) {
        lastFocus = opener;
        clearTimeout(hideTimer);
        fillPopup(ADS[current]); // whichever ad is showing when it's clicked
        modal.hidden = false;
        lockScroll();
        modal.getBoundingClientRect(); // let the browser place it before fading in
        modal.classList.add("ad-open");
        closeBtn.focus();
    }

    function closeAd() {
        if (modal.hidden || !modal.classList.contains("ad-open")) return;
        modal.classList.remove("ad-open");
        unlockScroll();
        if (lastFocus) lastFocus.focus();
        hideTimer = setTimeout(function () { modal.hidden = true; }, FADE_MS);
    }
    closeBtn.addEventListener("click", closeAd);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeAd(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAd(); });

    // adimg
    function makeImg(ad) {
        var img = el("img", "ad-img");
        img.src = ad.image;
        img.alt = ad.label || "Ad";
        return img;
    }

    var buttons = [];
    for (var i = 0; i < slots.length; i++) {
        var btn = el("button", "ad-link");
        btn.type = "button";
        btn.setAttribute("aria-haspopup", "dialog");
        if (ADS[current].label) btn.title = ADS[current].label;
        btn.appendChild(makeImg(ADS[current]));
        btn.addEventListener("click", (function (b) {
            return function () { openAd(b); };
        })(btn));

        slots[i].appendChild(btn);
        slots[i].classList.add("filled");
        buttons.push(btn);
    }

    // Every 10 seconds, fade to a different random ad (needs 2 or more ads)
    if (ADS.length < 2) return;

    function showAd(index) {
        var ad = ADS[index];
        current = index;
        buttons.forEach(function (btn) {
            var oldImg = btn.querySelector(".ad-img:not(.ad-img-leaving)");
            var newImg = makeImg(ad);
            newImg.classList.add("ad-img-next"); // starts invisible, on top of the old one
            btn.appendChild(newImg);
            btn.title = ad.label || "";
            newImg.getBoundingClientRect();
            newImg.classList.remove("ad-img-next"); // fades in
            if (oldImg) {
                oldImg.classList.add("ad-img-leaving");
                setTimeout(function () { oldImg.remove(); }, CROSSFADE_MS);
            }
        });
    }

    setInterval(function () {
        // Wait while the page is in the background or the popup is open
        if (document.hidden || !modal.hidden) return;

        var next;
        do {
            next = Math.floor(Math.random() * ADS.length);
        } while (next === current);

        // Load the next picture first so it never fades in half-loaded
        var preload = new Image();
        preload.onload = function () { showAd(next); };
        preload.src = ADS[next].image;
    }, ROTATE_MS);
})();
