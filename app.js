const url = 'https://rickandmortyapi.com/api/character/'
const container = document.querySelector('.container')
const details = document.querySelector('.details')
const searchInput = document.getElementById('searchInput')
const searchBtn = document.getElementById('searchBtn')

const createCard = (character) => {
    const div = document.createElement('div')
    div.className = 'card'
    const html = `
    <img src="${character.image}" alt="${character.name}">
    <h2>${character.name}</h2>
    <h3>${character.species}</h3>
    <h3>${character.status}</h3>
    <button class='btn' data-id="${character.id}">Ver más</button>
    `
    div.innerHTML = html;
    return div
}

const switchDiv = () => {
    container.classList.toggle('invisible')
    details.classList.toggle('invisible')
}

const getId = (e) => {
    if (e.target.classList.contains('btn')){
        const id = e.target.getAttribute('data-id')
        fetch(url + id)
        .then(response => response.json())
        .then(character => {
            const html = `
                <img src="${character.image}" alt="${character.name}">
                <h2>${character.name}</h2>
                <h3>${character.species}</h3>
                <h3>${character.status}</h3>
            `
            details.querySelector('div')
                .innerHTML = html
            switchDiv()
        })
    }
}

const searchCharacter = () => {
  const value = searchInput.value.trim().toLowerCase()

  if (value === '') return

  container.innerHTML = ''

  fetch(url + '?name=' + value)
    .then(respuesta => respuesta.json())
    .then(datos => {
      datos.results.forEach(personaje => {
        container.appendChild(createCard(personaje))
      })
    })
}

searchBtn.addEventListener('click', searchCharacter)

const page = Math.ceil(Math.random() * 42)

fetch(url + '?page=' + page)
    .then(response => response.json())
    .then(data => {
        data.results.forEach(character => {
            container.appendChild(createCard(character));
        })
    })

container.addEventListener('click', getId)