
// ELONSO DYNAMIC ARTICLE PAGE

const articles = window.ELONSO_ARTICLES || [];

const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");

const article = articles.find(item => item.slug === slug);

const title = document.getElementById("articleTitle");
const category = document.getElementById("articleCategory");
const description = document.getElementById("articleDescription");
const readTime = document.getElementById("articleReadTime");
const content = document.getElementById("articleContent");
const cover = document.getElementById("articleCover");

if (article) {

    document.title = article.title + " | Elonso";

    title.textContent = article.title;
    category.textContent = article.category.toUpperCase();
    description.textContent = article.description;
    readTime.textContent = article.readTime;
    cover.textContent = article.category.toUpperCase();

    content.innerHTML = "";

    article.content.forEach(section => {

        const heading = document.createElement("h2");
        heading.textContent = section.heading;

        const paragraph = document.createElement("p");
        paragraph.textContent = section.text;

        content.appendChild(heading);
        content.appendChild(paragraph);

    });

} else {

    document.title = "Article Not Found | Elonso";

    title.textContent = "Article Not Found";
    category.textContent = "ERROR";
    description.textContent = "Sorry, this article could not be found.";
    readTime.textContent = "";
    cover.textContent = "ELONSO";
    content.innerHTML = "";

}
