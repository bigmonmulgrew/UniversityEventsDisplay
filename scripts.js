function truncateWords(text, maxWords = 50) {
    const words = text.split(" ");
    if (words.length <= maxWords) return text;
    return words.slice(0, maxWords).join(" ") + "…";
}

async function loadEvent(jsonPath, eventContainerId, footerId) {
    const response = await fetch(jsonPath);
    const data = await response.json();

    const container = document.getElementById(eventContainerId);
    const truncatedDescription = truncateWords(data.description, 50);

    container.innerHTML = `
        <img src="${data.image}" class="event-image" alt="event image">

        <div class="event-title clickable">${data.title}</div>
        <div class="event-date">${data.date}</div>
        <div class="event-description">${truncatedDescription}</div>

        <div class="qr-container clickable">
            <canvas id="${eventContainerId}-qr"></canvas>
            <div><small>Scan for more info</small></div>
        </div>
    `;

    // Generate QR
    new QRious({
        element: document.getElementById(`${eventContainerId}-qr`),
        size: 200,
        value: data.link
    });

    // Click handling (title + QR)
    const openLink = () => window.open(data.link, "_blank");

    container.querySelector(".event-title").addEventListener("click", openLink);
    container.querySelector(".qr-container").addEventListener("click", openLink);

    // Footer notice counts
    document.getElementById(footerId).innerHTML = `
        Sticky Notices: ${data.sticky_index} of ${data.sticky_total}
        &nbsp; | &nbsp;
        Non-Sticky Notices: ${data.normal_index} of ${data.normal_total}
    `;
}

window.onload = () => {
    loadEvent("uni_event.json", "uni-event", "uni-footer");
    loadEvent("union_event.json", "union-event", "union-footer");
};