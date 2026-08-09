// Default newsletters shown when the project is opened for the first time

const defaultNewsletters = [
    {
        id: 1,
        title: "Welcome to Our Newsletter",
        content: "Welcome to our Newsletter Management System. Stay connected with the latest updates and announcements.",
        status: "Published",
        date: "09 Aug 2026"
    },
    {
        id: 2,
        title: "College Events and Announcements",
        content: "Stay informed about upcoming college events, activities, workshops and important announcements.",
        status: "Published",
        date: "08 Aug 2026"
    },
    {
        id: 3,
        title: "Technology and Innovation",
        content: "Explore the latest technology trends, innovations and interesting developments from the world of technology.",
        status: "Published",
        date: "07 Aug 2026"
    }
];

function getNewsletters() {

    const savedNewsletters =
        localStorage.getItem("newsletters");

    if (!savedNewsletters) {

        localStorage.setItem(
            "newsletters",
            JSON.stringify(defaultNewsletters)
        );

        return defaultNewsletters;
    }

    return JSON.parse(savedNewsletters);
}


function displayNewsletters() {

    const container =
        document.getElementById("newsletterContainer");

    if (!container) {
        return;
    }

    const newsletters = getNewsletters();

    const published =
        newsletters.filter(
            newsletter => newsletter.status === "Published"
        );

    if (published.length === 0) {

        container.innerHTML = `
            <div class="newsletter-card">
                <h3>No newsletters available</h3>
                <p>Check back later for new updates.</p>
            </div>
        `;

        return;
    }

    container.innerHTML = published.map(newsletter => `

        <div class="newsletter-card">

            <div class="newsletter-icon">
                📰
            </div>

            <h3>
                ${escapeHTML(newsletter.title)}
            </h3>

            <p>
                ${escapeHTML(newsletter.content)}
            </p>

            <div class="newsletter-date">
                Published: ${newsletter.date}
            </div>

            <span class="status-badge">
                Published
            </span>

        </div>

    `).join("");
}


function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


document.addEventListener(
    "DOMContentLoaded",
    displayNewsletters
);