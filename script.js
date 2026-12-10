
// ELONSO DYNAMIC CONTENT SYSTEM

const articles = window.ELONSO_ARTICLES || [];


// Render Articles

function renderArticles(list) {

    const articleGrid = document.getElementById("articleGrid");
    const noResults = document.getElementById("noResults");

    if (!articleGrid) return;

    articleGrid.innerHTML = "";

    if (list.length === 0) {
        noResults.hidden = false;
        return;
    }

    noResults.hidden = true;

    list.forEach(article => {

        const card = document.createElement("a");

        card.className = "article-card";
        card.href = `article.html?slug=${encodeURIComponent(article.slug)}`;

        card.style.textDecoration = "none";
        card.style.color = "inherit";

        card.innerHTML = `
            <div class="article-image">
                ${article.category.toUpperCase()}
            </div>

            <div class="article-content">

                <span>${article.category.toUpperCase()}</span>

                <h3>${article.title}</h3>

                <p>${article.description}</p>

                <small>${article.readTime}</small>

            </div>
        `;

        articleGrid.appendChild(card);

    });

}


// Search Articles

function searchArticles() {

    const input = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const filtered = articles.filter(article => {

        const content = (
            article.title + " " +
            article.category + " " +
            article.description
        ).toLowerCase();

        return content.includes(input);

    });

    renderArticles(filtered);

}


// Enter Key Search

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchArticles();
        }

    });

}


// Initial Load

renderArticles(articles);
            
