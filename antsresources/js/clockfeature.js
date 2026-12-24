// "Time for Ant" clock: shows Ant's local time (San Antonio, Central Time).
// Daylight saving time is handled automatically, so the label reads CST in
// winter and CDT in summer. Fills in every clock on the page (the desktop
// left column and the mobile side menu each have one).
(function () {
    var clocks = document.querySelectorAll(".ant-clock");
    if (!clocks.length) return;

    var TIME_ZONE = "America/Chicago";

    var timeFormat = new Intl.DateTimeFormat("en-US", {
        timeZone: TIME_ZONE,
        hour: "numeric",
        minute: "2-digit",
    });
    var zoneFormat = new Intl.DateTimeFormat("en-US", {
        timeZone: TIME_ZONE,
        timeZoneName: "short",
    });

    function update() {
        var now = new Date();
        var time = timeFormat.format(now);
        var zonePart = zoneFormat.formatToParts(now).find(function (part) {
            return part.type === "timeZoneName";
        });
        var zone = zonePart ? zonePart.value : "CST";

        for (var i = 0; i < clocks.length; i++) {
            var timeEl = clocks[i].querySelector(".ant-time");
            var zoneEl = clocks[i].querySelector(".ant-zone");
            if (timeEl) timeEl.textContent = time;
            if (zoneEl) zoneEl.textContent = zone;
        }
    }

    update();
    setInterval(update, 1000);
})();
