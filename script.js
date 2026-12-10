
function searchArticles() {

    const input = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const articles = document.querySelectorAll(".article-card");

    let found = 0;

    articles.forEach(article => {

        const content = article.innerText.toLowerCase();

        const match = content.includes(input);

        article.style.display = match ? "" : "none";

        if (match) found++;

    });

    document.getElementById("noResults").hidden = found > 0;
}

// Search when pressing Enter

document.getElementById("searchInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchArticles();
        }

    });
