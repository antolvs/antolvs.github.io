// To add an ad: put a square image in antsresources/images/ads/ and add an
// entry below.
//   image:       the picture
//   link:        where "Take me there" goes: a full address (https://...)
//                or a page on your own site (/blog.html)
//   label:       name of the place (shows on hover, and as the picture's alt text)
//   description: a sentence or two about where the ad takes people
// With more than one ad, a random one shows on each visit.
(function () {
    var ADS = [
         {
             image: "antsresources/images/ads/maggiead.png",
             link: "https://maggiebradford.carrd.co/",
             label: "Author Maggie Bradfor",
             description: "A talented writer and author who specializes in stories of loving and caring.",
         },
    ];

    var HEADER = "You are traveling to another dimension...";
    var BUTTON = "Take me there";

    var slots = document.querySelectorAll(".ad-slot");
    if (!slots.length || !ADS.length) return;

    var ad = ADS[Math.floor(Math.random() * ADS.length)];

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
    var desc = el("p", "ad-modal-desc", ad.description || "");
    var go = el("a", "ad-modal-go", BUTTON);
    go.href = ad.link;
    text.append(desc, go);

    var mImg = el("img", "ad-modal-img");
    mImg.src = ad.image;
    mImg.alt = ad.label || "";

    row.append(mImg, text);
    card.append(closeBtn, title, row);
    modal.appendChild(card);
    document.body.appendChild(modal);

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

    function openAd(smallImg, opener) {
        lastFocus = opener;
        modal.hidden = false;
        lockScroll();

        // zoom
        var from = smallImg.getBoundingClientRect();
        var to = mImg.getBoundingClientRect();
        if (from.width && to.width) {
            mImg.style.transition = "none";
            mImg.style.transformOrigin = "top left";
            mImg.style.transform = "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px) scale(" + (from.width / to.width) + ")";
            mImg.getBoundingClientRect();
            requestAnimationFrame(function () {
                mImg.style.transition = "transform .3s ease";
                mImg.style.transform = "";
            });
        }
        modal.classList.add("ad-open");
        closeBtn.focus();
    }

    function closeAd() {
        if (modal.hidden) return;
        modal.hidden = true;
        modal.classList.remove("ad-open");
        mImg.style.transform = "";
        unlockScroll();
        if (lastFocus) lastFocus.focus();
    }
    closeBtn.addEventListener("click", closeAd);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeAd(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAd(); });

    // adimg
    for (var i = 0; i < slots.length; i++) {
        var btn = el("button", "ad-link");
        btn.type = "button";
        if (ad.label) btn.title = ad.label;
        btn.setAttribute("aria-haspopup", "dialog");

        var img = el("img", "ad-img");
        img.src = ad.image;
        img.alt = ad.label || "Ad";

        btn.appendChild(img);
        btn.addEventListener("click", (function (b, im) {
            return function () { openAd(im, b); };
        })(btn, img));

        slots[i].appendChild(btn);
        slots[i].classList.add("filled");
    }
})();
