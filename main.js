import { pokemons } from "./pokemons.js"; 


const mainCard = document.getElementById('mainCard')

console.log(pokemons);


function renderList(item) {

  item.forEach(product => {

    const div = document.createElement('div')
    div.classList.add('card')
    div.innerHTML =
    `
    <div class="card bg-base-100 w-96 shadow-xl shadow-orange-500 bg-yellow-400 ">
     <span class="bg-error flex justify-end p-1 rounded-md w-max shadow-md">${product.num}</span>

    <figure>
        <img src="${product.img}" alt="Shoes" />
      </figure>
      <div class="card-body flex ">
        <h2 class="card-title ">${product.name}</h2>
        <p>${product.type}</p>
        <p> Candy count ${product.candy_count}</p>
        <p> Candy count ${product.weight}</p>
        <p> Candy count ${product.weaknesses}</p>
      </div>
    </div>
    `
    mainCard.append(div)
  });
}


renderList(pokemons)


let input = document.querySelector('#input')
const az = document.getElementById('az')
const za = document.getElementById('za')
const all = document.getElementById('all')


input.addEventListener('input', (e) => {
    mainCard.innerHTML = ''
    console.log(e.target.value);
    let qwerty = e.target.value.toLowerCase();

    const filtred = pokemons.filter(pokemons => 
        pokemons.name.toLowerCase().includes(qwerty)
    );

    console.log(filtred);

    renderList(filtred)
});


az.addEventListener('click' , ()=> {
  mainCard.innerHTML = ''
  const sorted = pokemons.sort((a,b) => a.name.localeCompare(b.name))
  renderList(sorted)
})


za.addEventListener('click' , ()=> {
  mainCard.innerHTML = ''
  const sorted = pokemons.sort((a,b) => b.name.localeCompare(a.name))
  renderList(sorted)
})


all.addEventListener('click' , () => {
  mainCard.innerHTML = ''
  renderList(pokemons)

})


