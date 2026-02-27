const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");
const base = "https://api.potterdb.com";
const data_url = `${base}/v1/potions/${slug}`;
let det
// name   born   died   gender   species   nationality  blood_status   house   eye_color   hair_color  image
// alias_names  family_members  jobs  romances  titles  wands

function make_card({
    name,
    characteristics,
    effect,
    difficulty,
    side_effects,
    ingredients = [],
    inventors = [],
    time,
    manufacturers = [],
    image
}) {

    const sec = document.getElementById('detaildiv')

    const heading = document.createElement('h1')
    heading.classList.add('heading')
    heading.innerHTML = name
    sec.append(heading)

    const condiv = document.createElement('div')
    condiv.classList.add('condiv')

    const imgdiv = document.createElement('div')
    imgdiv.classList.add('imgdiv')

    const textdiv = document.createElement('div')
    textdiv.classList.add('textdiv')

    if (!image) {
        image = 'https://potterdb.com/images/missing_potion.svg'
    }

    const img = document.createElement('img')
    img.classList.add('conimg')
    img.src = image
    imgdiv.append(img)

    // ✅ Correct variables
    const namehead = document.createElement('p')
    namehead.innerHTML = 'Name'
    const charName = document.createElement('p')
    charName.innerHTML = name

    const bornhead = document.createElement('p')
    bornhead.innerHTML = 'Difficulty'
    const charBorn = document.createElement('p')
    charBorn.innerHTML = difficulty

    const diedhead = document.createElement('p')
    diedhead.innerHTML = 'Effect'
    const charDied = document.createElement('p')
    charDied.innerHTML = effect

    const genderhead = document.createElement('p')
    genderhead.innerHTML = 'Side Effects'
    const charGender = document.createElement('p')
    charGender.innerHTML = side_effects

    const arr = [
        namehead, charName,
        bornhead, charBorn,
        diedhead, charDied,
        genderhead, charGender
    ]

    for (let i = 1; i < arr.length; i += 2) {
        if (arr[i] != null) {
            textdiv.append(arr[i - 1], arr[i])
        }
    }

    condiv.append(imgdiv, textdiv)
    sec.append(condiv)

    const extra = document.createElement('div')
    extra.classList.add('extra')

    // ✅ Ingredients
    if (ingredients.length !== 0) {
        const ing = document.createElement('div')
        ing.classList.add('extradivs')

        const inghead = document.createElement('h3')
        inghead.innerHTML = '<p>Ingredients</p><p class="rotatepls">▶</p>'
        ing.append(inghead)

        const inglist = document.createElement('ul')
        inglist.classList.add('extralists')

        for (let i of ingredients) {
            let li = document.createElement('li')
            li.textContent = i
            inglist.append(li)
        }

        ing.append(inglist)
        extra.append(ing)
    }

    // ✅ Inventors
    if (inventors.length !== 0) {
        const inventDiv = document.createElement('div')
        inventDiv.classList.add('extradivs')

        const inventHead = document.createElement('h3')
        inventHead.innerHTML = '<p>Inventors</p><p class="rotatepls">▶</p>'
        inventDiv.append(inventHead)

        const inventList = document.createElement('ul')
        inventList.classList.add('extralists')

        for (let i of inventors) {
            let li = document.createElement('li')
            li.textContent = i
            inventList.append(li)
        }

        inventDiv.append(inventList)
        extra.append(inventDiv)
    }

    // ✅ Manufacturers
    if (manufacturers.length !== 0) {
        const manufact = document.createElement('div')
        manufact.classList.add('extradivs')

        const manufacthead = document.createElement('h3')
        manufacthead.innerHTML = '<p>Manufacturers</p><p class="rotatepls">▶</p>'
        manufact.append(manufacthead)

        const manufactlist = document.createElement('ul')
        manufactlist.classList.add('extralists')

        for (let i of manufacturers) {
            let li = document.createElement('li')
            li.textContent = i
            manufactlist.append(li)
        }

        manufact.append(manufactlist)
        extra.append(manufact)
    }

    sec.append(extra)
}

async function detail() {
    const res = await fetch(data_url)
    const json = await res.json()

    if (!json.data) return

    make_card(json.data.attributes)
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