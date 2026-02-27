const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");
const base = "https://api.potterdb.com";
const data_url = `${base}/v1/spells/${slug}`;


// ---------------------
// Card Maker
// ---------------------
function make_card({
    name,
    incantation,
    effect,
    category,
    light,
    creator,
    hand,
    image
}) {

    const sec = document.getElementById('detaildiv');

    const heading = document.createElement('h1');
    heading.classList.add('heading');
    heading.innerHTML = name;
    sec.append(heading);

    const condiv = document.createElement('div');
    condiv.classList.add('condiv');

    const imgdiv = document.createElement('div');
    imgdiv.classList.add('imgdiv');

    const textdiv = document.createElement('div');
    textdiv.classList.add('textdiv');

    if (!image) {
        image = 'https://potterdb.com/images/missing_spell.svg';
    }

    const img = document.createElement('img');
    img.classList.add('conimg');
    img.src = image;
    imgdiv.append(img);

    // Info Fields
    const incHead = document.createElement('p');
    incHead.innerHTML = 'Incantation';
    const incVal = document.createElement('p');
    incVal.innerHTML = incantation;

    const effectHead = document.createElement('p');
    effectHead.innerHTML = 'Effect';
    const effectVal = document.createElement('p');
    effectVal.innerHTML = effect;

    const catHead = document.createElement('p');
    catHead.innerHTML = 'Category';
    const catVal = document.createElement('p');
    catVal.innerHTML = category;

    const lightHead = document.createElement('p');
    lightHead.innerHTML = 'Light';
    const lightVal = document.createElement('p');
    lightVal.innerHTML = light;

    const creatorHead = document.createElement('p');
    creatorHead.innerHTML = 'Creator';
    const creatorVal = document.createElement('p');
    creatorVal.innerHTML = creator;

    const arr = [
        incHead, incVal,
        effectHead, effectVal,
        catHead, catVal,
        lightHead, lightVal,
        creatorHead, creatorVal
    ];

    for (let i = 1; i < arr.length; i += 2) {
        if (arr[i] != null) {
            textdiv.append(arr[i - 1], arr[i]);
        }
    }

    condiv.append(imgdiv, textdiv);
    sec.append(condiv);
}


// ---------------------
// Fetch
// ---------------------
async function detail() {
    const res = await fetch(data_url);
    const json = await res.json();

    if (!json.data) return;

    make_card(json.data.attributes);
}

detail();