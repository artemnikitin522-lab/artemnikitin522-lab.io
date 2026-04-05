var cucumberProducts = [
  {
    id: 1,
    title: "Cucumber Gherkin",
    short_text: "Small and crispy, perfect for pickling",
    type: "Pickling Cucumber",
    tagline: "Excellent crunch and uniform size!",
    resistance: "HR: CMV, PM; IR: DM",
    plantTraits: ["Compact vine habit", "High yield potential", "Good leaf coverage"],
    cycles: ["Spring", "Summer", "Early Fall"],
    fruitTraits: ["Small 6-8 cm fruits", "Dark green color with spines", "Excellent crunch"],
    color: "Dark Green",
    image: "../assets/images/cucumbers/cucam1.jpg",
    desc: "Gherkin cucumber variety ideal for pickling.",
    price: 22.9,
    unitWeightKg: 0.15
  },
  {
    id: 2,
    title: "Cucumber Greenhouse Long",
    short_text: "Long, seedless English type",
    type: "Greenhouse Parthenocarpic",
    tagline: "Sweet, seedless, and burpless!",
    resistance: "HR: CMV, PM, CVYV; IR: DM",
    plantTraits: ["Vigorous vine", "Parthenocarpic fruit set", "Long harvest period"],
    cycles: ["Year-round greenhouse", "Spring", "Fall"],
    fruitTraits: ["30-35 cm length", "Seedless", "Thin skin, sweet taste"],
    color: "Dark Green",
    image: "../assets/images/cucumbers/cucam2.jpg",
    desc: "Long English cucumber variety perfect for greenhouse production.",
    price: 26.5,
    unitWeightKg: 0.12
  },
  {
    id: 3,
    title: "Cucumber Rodnichok",
    short_text: "Classic slicing cucumber",
    type: "Open-field Slicing",
    tagline: "Traditional favorite with great taste!",
    resistance: "HR: CMV, PM, Scab; IR: DM",
    plantTraits: ["Medium vigor", "Good branching", "Open field adapted"],
    cycles: ["Spring", "Summer"],
    fruitTraits: ["10-12 cm length", "Medium-dark green", "Classic cucumber taste"],
    color: "Medium Green",
    image: "../assets/images/cucumbers/cucam3.jpg",
    desc: "Classic slicing cucumber variety well-adapted to open field conditions.",
    price: 21.0,
    unitWeightKg: 0.14
  },
  {
    id: 4,
    title: "Cucumber Bush",
    short_text: "Compact plant, space-saving",
    type: "Bush Type",
    tagline: "Perfect for small gardens and containers!",
    resistance: "HR: CMV, PM, Anthracnose",
    plantTraits: ["Compact bush habit", "No trellis needed", "Space efficient"],
    cycles: ["Spring", "Summer"],
    fruitTraits: ["15-18 cm length", "Straight fruits", "Good for fresh eating"],
    color: "Dark Green",
    image: "../assets/images/cucumbers/cucam4.jpg",
    desc: "Bush cucumber variety ideal for small gardens and containers.",
    price: 20.5,
    unitWeightKg: 0.13
  },
  {
    id: 5,
    title: "Cucumber Nizhyn",
    short_text: "Traditional pickling variety",
    type: "Pickling Cucumber",
    tagline: "Heirloom variety for traditional pickling!",
    resistance: "HR: CMV, Scab; IR: PM, DM",
    plantTraits: ["Vigorous vine", "High yield", "Open field adapted"],
    cycles: ["Spring", "Summer"],
    fruitTraits: ["7-9 cm length", "Spines for pickling", "Crunchy texture"],
    color: "Light Green",
    image: "../assets/images/cucumbers/cucam5.jpg",
    desc: "Traditional heirloom pickling cucumber variety.",
    price: 23.4,
    unitWeightKg: 0.15
  }
];


function findProduct(id) {
  var n = Number(id);
  return cucumberProducts.find(function(p) { return p.id === n; }) ||
         tomatoProducts.find(function(p) { return p.id === n; }) ||
         null;
}