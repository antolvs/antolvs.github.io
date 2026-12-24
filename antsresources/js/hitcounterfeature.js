// Hit counter: shows how many unique visitors antolvs.com has had.
// The number lives in a Cloudflare Worker (see the setup steps). A visitor is
// counted on their first visit; after that their browser only reads the number.
(function () {
    // Address of the counter Worker. Change this if you use a different one.
    var COUNTER_URL = "https://hits.antolvs.com/hit";
    var DIGITS = 5; // pads with zeros: 00042

    var countEls = document.querySelectorAll(".hit-count");
    if (!countEls.length) return;
    function show(text) {
        for (var i = 0; i < countEls.length; i++) countEls[i].textContent = text;
    }

    var alreadyCounted = false;
    try { alreadyCounted = localStorage.hitCounted === "1"; } catch (e) {}

    fetch(COUNTER_URL, { method: alreadyCounted ? "GET" : "POST" })
        .then(function (response) {
            if (!response.ok) throw new Error("counter error " + response.status);
            return response.json();
        })
        .then(function (data) {
            var text = String(data.count);
            while (text.length < DIGITS) text = "0" + text;
            show(text);
            if (!alreadyCounted) {
                try { localStorage.hitCounted = "1"; } catch (e) {}
            }
        })
        .catch(function () {
            show("-----");
        });
})();
