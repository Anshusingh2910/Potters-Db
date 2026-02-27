const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");
const base = "https://api.potterdb.com";
const data_url = `${base}/v1/characters/${slug}`;
let det
// name   born   died   gender   species   nationality  blood_status   house   eye_color   hair_color  image
// alias_names  family_members  jobs  romances  titles  wands

function make_card({ name, born, died, gender, species, nationality, blood_status, house, eye_color, hair_color, image, alias_names, family_members, jobs, romances, titles, wands }) {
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

    if (image == null) {
        image = 'https://potterdb.com/images/missing_character.svg'
    }

    const img = document.createElement('img')
    img.classList.add('conimg')
    img.src = image
    imgdiv.append(img)


    const charName = document.createElement('p')
    const namehead = document.createElement('p')
    namehead.innerHTML = 'Name'
    charName.innerHTML = name

    const charBorn = document.createElement('p')
    const bornhead = document.createElement('p')
    bornhead.innerHTML = 'Born'
    charBorn.innerHTML = born

    const charDied = document.createElement('p')
    const diedhead = document.createElement('p')
    diedhead.innerHTML = 'Died'
    charDied.innerHTML = died

    const charGender = document.createElement('p')
    const genderhead = document.createElement('p')
    genderhead.innerHTML = 'Gender'
    charGender.innerHTML = gender

    const charSpecies = document.createElement('p')
    const specieshead = document.createElement('p')
    specieshead.innerHTML = 'Species'
    charSpecies.innerHTML = species

    const charNationality = document.createElement('p')
    const nationalityhead = document.createElement('p')
    nationalityhead.innerHTML = 'Nationality'
    charNationality.innerHTML = nationality

    const charBloodstatus = document.createElement('p')
    const bloodstatushead = document.createElement('p')
    bloodstatushead.innerHTML = 'Blood Status'
    charBloodstatus.innerHTML = blood_status

    const charHouse = document.createElement('p')
    const househead = document.createElement('p')
    househead.innerHTML = 'House'
    charHouse.innerHTML = house

    const charEyecolor = document.createElement('p')
    const eyecolorhead = document.createElement('p')
    eyecolorhead.innerHTML = 'Eye Color'
    charEyecolor.innerHTML = eye_color

    const charHaircolor = document.createElement('p')
    const haircolorhead = document.createElement('p')
    haircolorhead.innerHTML = 'Hair Color'
    charHaircolor.innerHTML = hair_color

    const arr = [namehead, name, bornhead, born, diedhead, died, genderhead, gender,
        specieshead, species, nationalityhead, nationality, bloodstatushead,
        blood_status, househead, house, eyecolorhead, eye_color, haircolorhead, hair_color]

    for (let i = 1; i <= 20; i += 2) {
        if (arr[i] != null) {
            textdiv.append(arr[i - 1], arr[i])
        }
    }

    condiv.append(imgdiv, textdiv)

    const extra = document.createElement('div')
    extra.classList.add('extra')

    const alias = document.createElement('div')
    alias.classList.add('alias', 'extradivs')
    const aliashead = document.createElement('h3')
    aliashead.innerHTML = '<p>Alias Names</p><p class="rotatepls">▶</p>'
    alias.append(aliashead)
    const aliaslist = document.createElement('ul')
    aliaslist.classList.add('aliaslist', 'extralists')
    for (let i of alias_names) {
        let li = document.createElement('li')
        li.textContent = i
        aliaslist.append(li)
    }
    alias.append(aliaslist)


    const fam = document.createElement('div')
    fam.classList.add('fam', 'extradivs')
    const famhead = document.createElement('h3')
    famhead.innerHTML = '<p>Family Members</p><p class="rotatepls">▶</p>'
    fam.append(famhead)
    const famlist = document.createElement('ul')
    famlist.classList.add('famlist', 'extralists')
    for (let i of family_members) {
        let li = document.createElement('li')
        li.textContent = i
        famlist.append(li)
    }
    fam.append(famlist)


    const job = document.createElement('div')
    job.classList.add('job', 'extradivs')
    const jobhead = document.createElement('h3')
    jobhead.innerHTML = '<p>Jobs</p><p class="rotatepls">▶</p>'
    job.append(jobhead)
    const joblist = document.createElement('ul')
    joblist.classList.add('joblist', 'extralists')
    for (let i of jobs) {
        let li = document.createElement('li')
        li.textContent = i
        joblist.append(li)
    }
    job.append(joblist)


    const rom = document.createElement('div')
    rom.classList.add('rom', 'extradivs')
    const romhead = document.createElement('h3')
    romhead.innerHTML = '<p>Romances</p><p class="rotatepls">▶</p>'
    rom.append(romhead)
    const romlist = document.createElement('ul')
    romlist.classList.add('romlist', 'extralists')
    for (let i of romances) {
        let li = document.createElement('li')
        li.textContent = i
        romlist.append(li)
    }
    rom.append(romlist)


    const tit = document.createElement('div')
    tit.classList.add('tit', 'extradivs')
    const tithead = document.createElement('h3')
    tithead.innerHTML = '<p>Titles</p><p class="rotatepls">▶</p>'
    tit.append(tithead)
    const titlist = document.createElement('ul')
    titlist.classList.add('titlist', 'extralists')
    for (let i of titles) {
        let li = document.createElement('li')
        li.textContent = i
        titlist.append(li)
    }
    tit.append(titlist)


    const wand = document.createElement('div')
    wand.classList.add('wand', 'extradivs')
    const wandhead = document.createElement('h3')
    wandhead.innerHTML = '<p>Wands</p><p class="rotatepls">▶</p>'
    wand.append(wandhead)
    const wandlist = document.createElement('ul')
    wandlist.classList.add('wandlist', 'extralists')
    for (let i of wands) {
        let li = document.createElement('li')
        li.textContent = i
        wandlist.append(li)
    }
    wand.append(wandlist)


    sec.append(condiv)
    if (alias_names.length != 0) {
        extra.append(alias)
    }
    if (family_members.length != 0) {
        extra.append(fam)
    }
    if (jobs.length != 0) {
        extra.append(job)
    }
    if (romances.length != 0) {
        extra.append(rom)
    }
    if (titles.length != 0) {
        extra.append(tit)
    }
    if (wands.length != 0) {
        extra.append(wand)
    }
    sec.append(extra)

}

async function detail() {
    const { data } = await (await fetch(data_url)).json();
    const { attributes } = data;
    make_card(attributes);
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