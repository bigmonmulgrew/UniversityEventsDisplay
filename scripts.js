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

        <div class="event-title">${data.title}</div>
        <div class="event-date">${data.date}</div>
        <div class="event-description">${truncatedDescription}</div>

        <div class="qr-container">
            <canvas id="${eventContainerId}-qr"></canvas>
            <div><small>Scan for more info</small></div>
        </div>
    `;

    // Generate QR — now bigger (200px)
    new QRious({
        element: document.getElementById(`${eventContainerId}-qr`),
        size: 200,
        value: data.link
    });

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
