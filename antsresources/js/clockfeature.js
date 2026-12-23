// "Time for Ant" clock: shows Ant's local time (San Antonio, Central Time).
// Daylight saving time is handled automatically, so the label reads CST in
// winter and CDT in summer.
(function () {
    var timeEl = document.getElementById("ant-time");
    var zoneEl = document.getElementById("ant-zone");
    if (!timeEl || !zoneEl) return;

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
        timeEl.textContent = timeFormat.format(now);

        var zonePart = zoneFormat.formatToParts(now).find(function (part) {
            return part.type === "timeZoneName";
        });
        zoneEl.textContent = zonePart ? zonePart.value : "CST";
    }

    update();
    setInterval(update, 1000);
})();
