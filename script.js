const apiUrl = 'https://pokeapi.co/api/v2/pokemon/10';

fetch(apiUrl)
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(pokemonData => {
    console.log('Pokemon Data:', pokemonData);

    document.getElementById('name').textContent = `Name : ${pokemonData.name}`;
    document.getElementById('height').textContent = `Height : ${pokemonData.height}`; 
    document.getElementById('weight').textContent = `Weight : ${pokemonData.weight}`;

    const imgElement = document.querySelector('img');

    imgElement.src = pokemonData.sprites.other.home.front_default;

    imgElement.alt = pokemonData.name;
  })
  .catch(error => {
    console.error('Error:', error);
  });
