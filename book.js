const BASE_URL = "https://api.potterdb.com";
let pageNumber = 1;

// cover, title, author, release_date, slug
function createBookCard({
    cover,
    title,
    author,
    release_date,
    slug
}) {

    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");   // ✅ fixed

    const bookCover = document.createElement("img");
    bookCover.classList.add("book-cover"); // ✅ fixed
    bookCover.src = cover || "https://potterdb.com/images/missing_book.svg";
    bookCard.appendChild(bookCover);

    const bookTitle = document.createElement("h3");
    bookTitle.innerText = title;
    bookCard.appendChild(bookTitle);

    const bookAuthor = document.createElement("p");
    bookAuthor.innerText = "Author: " + (author || "Unknown");
    bookCard.appendChild(bookAuthor);

    const bookRelease = document.createElement("p");
    bookRelease.innerText = "Release Date: " + (release_date || "Unknown");
    bookCard.appendChild(bookRelease);

        const redirectionBtn = document.createElement("button");
        redirectionBtn.innerText = "View Book";
        redirectionBtn.classList.add("redirection-btn");
    
        redirectionBtn.addEventListener("click", () => {
            console.log("Slug is:", slug);
            window.location.href = `details_book.html?slug=${slug}`;
        });
    
        bookCard.appendChild(redirectionBtn);
        document.getElementById("section-container").appendChild(bookCard);
    }
    
    // 🔹 Fetch Books
    async function getBookData() {
        const endpoint = `/v1/books?page[size]=28&page[number]=${pageNumber}`;

        const loader = document.getElementById("loader");
        loader.style.display = "block";

        const { data } = await (
            await fetch(BASE_URL + endpoint)
        ).json();

        data.forEach(({ attributes }) => {
            const { cover, title, author, release_date, slug } = attributes;
            console.log(attributes);
            createBookCard({
                cover,
                title,
                author,
                release_date,
                slug
            });
        });

        loader.style.display = "none";
    }

    // 🔹 First Load
    getBookData();

    // 🔹 Load More
    document.getElementById("load-more").addEventListener("click", () => {
        pageNumber++;
        getBookData();
    });