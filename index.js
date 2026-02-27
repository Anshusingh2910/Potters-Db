async function getData() {
    const loader = document.getElementById("loader");
    const container = document.getElementById("cardContainer");

    const response = await fetch("https://api.potterdb.com/v1/characters?page[size]=4");
    const data = await response.json();

    loader.style.display = "none";  // hide full page loader

    data.data.forEach(item => {
        const card = document.createElement("div");
        card.innerHTML = `
            <h3>${item.attributes.name}</h3>
            <p>${item.attributes.species}</p>
        `;
        container.appendChild(card);
    });
}

getData();
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});