async function getCharacterData(characterName) {
  const response = await fetch('https://thronesapi.com/api/v2/Characters');
  const data = await response.json();
  return data.find((el) => el.firstName === characterName);
}

function randomStatus() {
  const statuses = ["Alive", "Deceased", "Unknown"];
  return statuses[Math.floor(Math.random() * statuses.length)];
}

function randomLocation() {
  const locations = [
    "King’s Landing",
    "Winterfell",
    "Dragonstone",
    "The Wall",
    "Essos",
    "Casterly Rock"
  ];
  return locations[Math.floor(Math.random() * locations.length)];
}

async function renderCharacter(characterName) {
  const character = await getCharacterData(characterName);

  if (!character) {
    console.error("Character not found");
    return;
  }

  const { fullName, family, title, imageUrl } = character;
  const status = randomStatus();
  const location = randomLocation();

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div class="badge">${status}</div>
    <div class="image">
      <img src="${imageUrl}" alt="${fullName}">
    </div>
    <div class="info">
      <h1>${fullName}</h1>
      <h3><strong>Title:</strong> ${title || "N/A"}</h3>
      <h3><strong>House:</strong> ${family || "Unknown"}</h3>
      <div class="stat"><strong>Current Location:</strong> ${location}</div>
      <div class="stat"><strong>Allegiance:</strong> ${family || "Independent"}</div>
    </div>
  `;

  document.querySelector(".container").appendChild(card);
}

async function main() {
  await renderCharacter("Tyrion");
}

main();
