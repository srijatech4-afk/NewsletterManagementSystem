// Check admin login

if (
    sessionStorage.getItem("adminLoggedIn") !== "true"
) {
    window.location.href = "login.html";
}


// Get newsletters

function getNewsletters() {

    return JSON.parse(
        localStorage.getItem("newsletters") || "[]"
    );
}


// Save newsletters

function saveNewsletters(newsletters) {

    localStorage.setItem(
        "newsletters",
        JSON.stringify(newsletters)
    );
}


// Display dashboard statistics

function updateStatistics() {

    const newsletters = getNewsletters();

    const subscribers = JSON.parse(
        localStorage.getItem("subscribers") || "[]"
    );

    document.getElementById(
        "totalNewsletters"
    ).textContent = newsletters.length;

    document.getElementById(
        "publishedNewsletters"
    ).textContent =
        newsletters.filter(
            newsletter =>
                newsletter.status === "Published"
        ).length;

    document.getElementById(
        "totalSubscribers"
    ).textContent =
        subscribers.length;
}


// Show dashboard section

function showSection(section) {

    document.getElementById(
        "dashboardSection"
    ).style.display = "none";

    document.getElementById(
        "newslettersSection"
    ).style.display = "none";

    document.getElementById(
        "subscribersSection"
    ).style.display = "none";


    if (section === "dashboard") {

        document.getElementById(
            "dashboardSection"
        ).style.display = "block";

    }

    if (section === "newsletters") {

        document.getElementById(
            "newslettersSection"
        ).style.display = "block";

        displayNewsletters();

    }

    if (section === "subscribers") {

        document.getElementById(
            "subscribersSection"
        ).style.display = "block";

        displaySubscribers();

    }
}


// Add newsletter

document
    .getElementById("newsletterForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const title =
                document.getElementById(
                    "newsletterTitle"
                ).value.trim();

            const content =
                document.getElementById(
                    "newsletterContent"
                ).value.trim();

            const status =
                document.getElementById(
                    "newsletterStatus"
                ).value;


            const newsletter = {

                id: Date.now(),

                title: title,

                content: content,

                status: status,

                date: new Date().toLocaleDateString(
                    "en-GB"
                )

            };


            const newsletters =
                getNewsletters();

            newsletters.unshift(newsletter);

            saveNewsletters(newsletters);


            const message =
                document.getElementById(
                    "newsletterMessage"
                );

            message.className =
                "message success";

            message.textContent =
                "Newsletter added successfully!";

            message.style.display =
                "block";


            document
                .getElementById("newsletterForm")
                .reset();


            updateStatistics();

            displayNewsletters();

        }
    );


// Display newsletters

function displayNewsletters() {

    const newsletters =
        getNewsletters();

    const container =
        document.getElementById(
            "newsletterTable"
        );


    if (newsletters.length === 0) {

        container.innerHTML =
            "<p>No newsletters available.</p>";

        return;
    }


    container.innerHTML = `

        <table class="admin-table">

            <thead>

                <tr>

                    <th>Title</th>

                    <th>Status</th>

                    <th>Date</th>

                    <th>Action</th>

                </tr>

            </thead>

            <tbody>

                ${newsletters.map(
                    newsletter => `

                    <tr>

                        <td>
                            ${escapeHTML(
                                newsletter.title
                            )}
                        </td>

                        <td>
                            ${newsletter.status}
                        </td>

                        <td>
                            ${newsletter.date}
                        </td>

                        <td>

                            <button
                                class="action-btn delete-btn"
                                onclick="deleteNewsletter(${newsletter.id})"
                            >
                                Delete
                            </button>

                        </td>

                    </tr>

                `
                ).join("")}

            </tbody>

        </table>

    `;
}


// Delete newsletter

function deleteNewsletter(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this newsletter?"
        );

    if (!confirmDelete) {
        return;
    }


    let newsletters =
        getNewsletters();

    newsletters =
        newsletters.filter(
            newsletter =>
                newsletter.id !== id
        );

    saveNewsletters(newsletters);

    displayNewsletters();

    updateStatistics();

}


// Display subscribers

function displaySubscribers() {

    const subscribers =
        JSON.parse(
            localStorage.getItem(
                "subscribers"
            ) || "[]"
        );

    const container =
        document.getElementById(
            "subscriberTable"
        );


    if (subscribers.length === 0) {

        container.innerHTML =
            "<p>No subscribers yet.</p>";

        return;
    }


    container.innerHTML = `

        <table class="admin-table">

            <thead>

                <tr>

                    <th>Name</th>

                    <th>Email</th>

                    <th>Date</th>

                    <th>Action</th>

                </tr>

            </thead>

            <tbody>

                ${subscribers.map(
                    subscriber => `

                    <tr>

                        <td>
                            ${escapeHTML(
                                subscriber.name
                            )}
                        </td>

                        <td>
                            ${escapeHTML(
                                subscriber.email
                            )}
                        </td>

                        <td>
                            ${subscriber.date}
                        </td>

                        <td>

                            <button
                                class="action-btn delete-btn"
                                onclick="deleteSubscriber(${subscriber.id})"
                            >
                                Delete
                            </button>

                        </td>

                    </tr>

                `
                ).join("")}

            </tbody>

        </table>

    `;
}


// Delete subscriber

function deleteSubscriber(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this subscriber?"
        );

    if (!confirmDelete) {
        return;
    }


    let subscribers =
        JSON.parse(
            localStorage.getItem(
                "subscribers"
            ) || "[]"
        );


    subscribers =
        subscribers.filter(
            subscriber =>
                subscriber.id !== id
        );


    localStorage.setItem(
        "subscribers",
        JSON.stringify(subscribers)
    );


    displaySubscribers();

    updateStatistics();

}


// Logout

function logout() {

    sessionStorage.removeItem(
        "adminLoggedIn"
    );

    window.location.href =
        "login.html";
}


// Prevent HTML injection

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


// Initial dashboard load

updateStatistics();