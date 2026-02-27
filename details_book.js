const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");
const base = "https://api.potterdb.com";
const data_url = `${base}/v1/books/${slug}`;

function make_card({
    title,
    author,
    release_date,
    description,
    pages,
    dedication,
    cover
}) {

    const sec = document.getElementById('detaildiv');

    const heading = document.createElement('h1');
    heading.classList.add('heading');
    heading.innerHTML = title;
    sec.append(heading);

    const condiv = document.createElement('div');
    condiv.classList.add('condiv');

    const imgdiv = document.createElement('div');
    imgdiv.classList.add('imgdiv');

    const textdiv = document.createElement('div');
    textdiv.classList.add('textdiv');

    if (!cover) {
        cover = 'https://potterdb.com/images/missing_book.svg';
    }

    const img = document.createElement('img');
    img.classList.add('conimg');
    img.src = cover;
    imgdiv.append(img);

    // Info Fields
    const authorHead = document.createElement('p');
    authorHead.innerHTML = 'Author';
    const authorVal = document.createElement('p');
    authorVal.innerHTML = author;

    const releaseHead = document.createElement('p');
    releaseHead.innerHTML = 'Release Date';
    const releaseVal = document.createElement('p');
    releaseVal.innerHTML = release_date;

    const pagesHead = document.createElement('p');
    pagesHead.innerHTML = 'Pages';
    const pagesVal = document.createElement('p');
    pagesVal.innerHTML = pages;

    const dedicationHead = document.createElement('p');
    dedicationHead.innerHTML = 'Dedication';
    const dedicationVal = document.createElement('p');
    dedicationVal.innerHTML = dedication;

    const descHead = document.createElement('p');
    descHead.innerHTML = 'Description';
    const descVal = document.createElement('p');
    descVal.innerHTML = description;

    const arr = [
        authorHead, authorVal,
        releaseHead, releaseVal,
        pagesHead, pagesVal,
        dedicationHead, dedicationVal,
        descHead, descVal
    ];

    for (let i = 1; i < arr.length; i += 2) {
        if (arr[i]) {
            textdiv.append(arr[i - 1], arr[i]);
        }
    }

    condiv.append(imgdiv, textdiv);
    sec.append(condiv);
}

async function detail() {
    const res = await fetch(data_url);
    const json = await res.json();

    if (!json.data) return;

    make_card(json.data.attributes);
}

detail().then(() => {

    const lips = document.querySelectorAll('.extradivs h3')
    const hips = document.querySelectorAll('.extradivs ul')
    lips.forEach((element, idx) => {
        element.addEventListener('click', () => {
            hips[idx].classList.toggle('extralists')
            element.children[1].classList.toggle('rotateme')
        })

    });

})