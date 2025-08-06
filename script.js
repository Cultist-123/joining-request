const petList = [
  "Acidog", "Adoring Shadow", "Armadillo", "Axolotl", "Barn Owl", "Bat", "Bear", "Black Cat",
  "Black Spider", "Boar", "Bugdog", "Bull", "Camel", "Caracal", "Coldog", "Combat Fairy",
  "Combat Egg", "Cow", "Cratodon", "Dark Wisp", "Deer", "Digger Shadow", "Dog", "Dragon",
  "Dragon Egg", "Draconic Gaze", "Easter Bunny", "Electric Fairy", "Enchanting Gaze",
  "Fairy Egg", "Fennec Fox", "Fire Fairy", "Fire Egg", "Fire Statue", "Fire Wisp", "Floodog",
  "Flying Squirrel", "Fox", "Genie", "Giant Bee", "Giant Mantis", "Giant Moth", "Glacial Gaze",
  "Gold Golem", "Goldfish", "Grim Reaper", "Guardian Shadow", "Hedgehog", "Hellhound", "Horse",
  "Ibex", "Ice Dragon", "Ice Egg", "Ice Fairy", "Ice Golem", "Ice Mask", "Iceberg", "Inferno Gaze",
  "Infesting Gaze", "Infesting Egg", "Insect Fairy", "Kangaroo", "Krampus", "Living Mushroom",
  "Lizardman", "Lynx", "Mammoth", "Mauve", "Menhir", "Normal Fairy", "Normal Mask", "Octopus",
  "Oryx", "Ostrich", "Penguin", "Plant Fairy", "Plant Mask", "Plant Statue", "Poison Fairy",
  "Polar Bear", "Polecat", "Pudgy Shadow", "Punchy Gaze", "Rabbat", "Rabbid" ,"Rabblow",
  "Rabburn", "Rabyss", "Rat", "Raven", "Reindeer", "Rexdog", "Rock Fairy", "Rock Mask", "Salamander",
  "Savant Shadow", "Scrappy Shadow", "Sea Crab", "Seahorse", "Shark", "Sheep", "Siren", "Skunk",
  "Snow Fox", "Snow Rabbit", "Snow Wolf", "Spectral Gaze", "Spectral Egg", "Spectrum", "Spectrum Fairy",
  "Squid", "Stingray", "Stone Golem", "Tambidi", "Toad", "Turkey", "Unicorn", "Vulture", "Warg",
  "Water Fairy", "Water Mask", "Water Statue", "White Spider", "Wolf", "Yellow Scorpion", "Yeti"
];

const petCountSelect = document.getElementById("petCount");
const petInputArea = document.getElementById("petInputArea");

petCountSelect.addEventListener("change", () => {
  petInputArea.innerHTML = "";

  if (petCountSelect.value === "5+") {
    const input = document.createElement("input");
    input.type = "number";
    input.min = 5;
    input.placeholder = "Enter number of OB pets";
    input.id = "petTotal";
    input.required = true;
    petInputArea.appendChild(input);

    input.addEventListener("input", () => {
      const count = Number(input.value);
      if (count >= 5) renderPetFields(count);
      else document.querySelectorAll(".pet-box").forEach(e => e.remove());
    });
  } else if (petCountSelect.value) {
    renderPetFields(Number(petCountSelect.value));
  }
});

function renderPetFields(count) {
  document.querySelectorAll(".pet-box").forEach(e => e.remove());

  for (let i = 1; i <= count; i++) {
    const box = document.createElement("div");
    box.className = "pet-box";
    box.innerHTML = `
      <label>Pet ${i} Name:</label>
      <select name="pet${i}-name" required>
        ${petList.map(pet => `<option value="${pet}">${pet}</option>`).join('')}
      </select>
      <label>Level (0–60):</label>
      <input type="number" name="pet${i}-lvl" min="0" max="60" required />
      <label>OB (0–30):</label>
      <input type="number" name="pet${i}-ob" min="0" max="30" required />
    `;
    petInputArea.appendChild(box);
  }
}

document.getElementById("requestForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);

  const petCountValue = formData.get("petCount");
  let count = petCountValue === "5+" ? Number(document.getElementById("petTotal").value) : Number(petCountValue);
  const pets = [];

  for (let i = 1; i <= count; i++) {
    pets.push({
      name: formData.get(`pet${i}-name`),
      level: Number(formData.get(`pet${i}-lvl`)),
      ob: Number(formData.get(`pet${i}-ob`))
    });
  }

  formData.append("pets", JSON.stringify(pets));

  try {
    const response = await fetch("/api/send", {
      method: "POST",
      body: formData
    });

    if (response.ok) {
      alert("✅ Request submitted successfully!");
      form.reset();
      petInputArea.innerHTML = "";
    } else {
      alert("❌ Failed to submit request.");
    }
  } catch (err) {
    console.error(err);
    alert("❌ Error while sending request.");
  }
});
