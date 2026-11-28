// ============================================================================
// [1] CONFIGURAÇÕES DE TIPOS E TABELA DE EFETIVIDADE (TYPE CHART)
// ============================================================================
const TYPE_COLORS = {
    Normal: "#A8A77A", Fire: "#EE8130", Water: "#6390F0", Electric: "#F7D02C",
    Grass: "#7AC74C", Ice: "#96D9D6", Fighting: "#C22E28", Poison: "#A33EA1",
    Ground: "#E2BF65", Flying: "#A98FF3", Psychic: "#F95587", Bug: "#A6B91A",
    Rock: "#B6A136", Ghost: "#735797", Dragon: "#6F35FC", Dark: "#705898",
    Steel: "#B7B7CE", Fairy: "#D685AD"
};

const ALL_TYPES = Object.keys(TYPE_COLORS);

const TYPE_CHART = {
    Normal: { Rock: 0.5, Ghost: 0, Steel: 0.5 },
    Fire: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 2, Bug: 2, Rock: 0.5, Dragon: 0.5, Steel: 2 },
    Water: { Fire: 2, Water: 0.5, Grass: 0.5, Ground: 2, Rock: 2, Dragon: 0.5 },
    Electric: { Water: 2, Electric: 0.5, Grass: 0.5, Ground: 0, Flying: 2, Dragon: 0.5 },
    Grass: { Fire: 0.5, Water: 2, Grass: 0.5, Poison: 0.5, Ground: 2, Flying: 0.5, Bug: 0.5, Rock: 2, Dragon: 0.5, Steel: 0.5 },
    Ice: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 0.5, Ground: 2, Flying: 2, Dragon: 2, Steel: 0.5 },
    Fighting: { Normal: 2, Ice: 2, Poison: 0.5, Flying: 0.5, Psychic: 0.5, Bug: 0.5, Rock: 2, Ghost: 0, Dark: 2, Steel: 2, Fairy: 0.5 },
    Poison: { Grass: 2, Poison: 0.5, Ground: 0.5, Rock: 0.5, Ghost: 0.5, Steel: 0, Fairy: 2 },
    Ground: { Fire: 2, Electric: 2, Grass: 0.5, Poison: 2, Flying: 0, Bug: 0.5, Rock: 2, Steel: 2 },
    Flying: { Electric: 0.5, Grass: 2, Fighting: 2, Bug: 2, Rock: 0.5, Steel: 0.5 },
    Psychic: { Fighting: 2, Poison: 2, Psychic: 0.5, Dark: 0, Steel: 0.5 },
    Bug: { Fire: 0.5, Grass: 2, Fighting: 0.5, Poison: 0.5, Flying: 0.5, Psychic: 2, Ghost: 0.5, Dark: 2, Steel: 0.5, Fairy: 0.5 },
    Rock: { Fire: 2, Ice: 2, Fighting: 0.5, Ground: 0.5, Flying: 2, Bug: 2, Steel: 0.5 },
    Ghost: { Normal: 0, Psychic: 2, Ghost: 2, Dark: 0.5 },
    Dragon: { Dragon: 2, Steel: 0.5, Fairy: 0 },
    Dark: { Fighting: 0.5, Psychic: 2, Ghost: 2, Dark: 0.5, Fairy: 0.5 },
    Steel: { Fire: 0.5, Water: 0.5, Electric: 0.5, Ice: 2, Rock: 2, Steel: 0.5, Fairy: 2 },
    Fairy: { Fire: 0.5, Fighting: 2, Poison: 0.5, Dragon: 2, Dark: 2, Steel: 0.5 }
};

// ============================================================================
// [2] LISTA DE ITENS EQUIPÁVEIS (INCLUINDO EVIOLITE)
// ============================================================================
const ITEMS = [
    { id: "none", name: "Sem Item" },
    { id: "leftovers", name: "Leftovers" },
    { id: "life-orb", name: "Life Orb" },
    { id: "choice-scarf", name: "Choice Scarf" },
    { id: "sitrus-berry", name: "Sitrus Berry" },
    { id: "rocky-helmet", name: "Rocky Helmet" },
    { id: "focus-sash", name: "Focus Sash" },
    { id: "toxic-orb", name: "Toxic Orb" },
    { id: "flame-orb", name: "Flame Orb" },
    { id: "choice-band", name: "Choice Band" },
    { id: "choice-specs", name: "Choice Specs" },
    { id: "assault-vest", name: "Assault Vest" },
    { id: "expert-belt", name: "Expert Belt" },
    { id: "heavy-duty-boots", name: "Heavy-Duty Boots" },
    { id: "muscle-band", name: "Muscle Band" },
    { id: "wise-glasses", name: "Wise Glasses" },
    { id: "black-sludge", name: "Black Sludge" },
    { id: "shell-bell", name: "Shell Bell" },
    { id: "weakness-policy", name: "Weakness Policy" },
    { id: "lum-berry", name: "Lum Berry" },
    { id: "safety-goggles", name: "Safety Goggles" },
    { id: "eviolite", name: "Eviolite" }
];

const CHOICE_ITEMS = ["choice-band", "choice-specs", "choice-scarf"];
const NOT_FULLY_EVOLVED = ["Porygon2", "Chansey", "Pikachu", "Murkrow"];
const PUNCH_MOVES = ["Mach Punch", "Thunder Punch", "Ice Punch", "Fire Punch", "Drain Punch", "Bullet Punch", "Dynamic Punch"];

const FOE_SPREAD_MOVES = [
    "Hyper Voice", "Dazzling Gleam", "Rock Slide", "Heat Wave",
    "Make It Rain", "Eruption", "Glacial Lance", "Overdrive"
];

const ALL_FIELD_MOVES = [
    "Earthquake", "Surf", "Discharge", "Sludge Wave", "Boomburst"
];

const SPREAD_MOVES = [...FOE_SPREAD_MOVES, ...ALL_FIELD_MOVES];

// ============================================================================
// [3] TREINADORES DISPONÍVEIS E POKÉDEX COMPLETA
// ============================================================================
const TRAINERS = [
    "red", "blue", "leaf", "ethan", "lyra", "silver", "brendan", "may", "wally",
    "lucas", "dawn", "barry", "hilbert", "hilda", "nate", "rosa", "calem", "serena",
    "ash", "cynthia", "steven", "lance", "wallace", "iris", "diantha", "leon",
    "giovanni", "guzma", "n"
];

const POKEDEX = [
    { name: "Articuno", ability: "Snow Cloak", type: ["Ice", "Flying"], hp: 260, atk: 85, def: 100, spa: 95, spd: 125, spe: 85, sprite: "articuno", moves: [{ n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Hurricane", p: 110, t: "Flying", c: "spec", a: 70 }, { n: "Freeze-Dry", p: 70, t: "Ice", c: "spec", a: 100 }, { n: "Roost", p: 0, t: "Flying", c: "status", a: 100 }] },
    { name: "Moltres", ability: "Flame Body", type: ["Fire", "Flying"], hp: 260, atk: 100, def: 90, spa: 125, spd: 85, spe: 90, sprite: "moltres", moves: [{ n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Hurricane", p: 110, t: "Flying", c: "spec", a: 70 }, { n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }, { n: "Roost", p: 0, t: "Flying", c: "status", a: 100 }] },
    { name: "Indeedee", ability: "Psychic Surge", type: ["Psychic", "Normal"], hp: 230, atk: 65, def: 55, spa: 105, spd: 95, spe: 95, sprite: "indeedee", moves: [{ n: "Psychic", p: 90, t: "Psychic", c: "spec", a: 100 }, { n: "Hyper Voice", p: 90, t: "Normal", c: "spec", a: 100 }, { n: "Helping Hand", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Trick Room", p: 0, t: "Psychic", c: "status", a: 100 }] },
    { name: "Porygon2", ability: "Download", type: ["Normal"], hp: 265, atk: 80, def: 90, spa: 105, spd: 95, spe: 60, sprite: "porygon2", moves: [{ n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Thunderbolt", p: 90, t: "Electric", c: "spec", a: 100 }, { n: "Recover", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Trick Room", p: 0, t: "Psychic", c: "status", a: 100 }] },
    { name: "Porygon-Z", ability: "Adaptability", type: ["Normal"], hp: 255, atk: 80, def: 70, spa: 135, spd: 75, spe: 90, sprite: "porygonz", moves: [{ n: "Hyper Beam", p: 150, t: "Normal", c: "spec", a: 90 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Trick Room", p: 0, t: "Psychic", c: "status", a: 100 }] },
    { name: "Slowking", ability: "Regenerator", type: ["Water", "Psychic"], hp: 275, atk: 75, def: 80, spa: 100, spd: 110, spe: 30, sprite: "slowking", moves: [{ n: "Scald", p: 80, t: "Water", c: "spec", a: 100 }, { n: "Psychic", p: 90, t: "Psychic", c: "spec", a: 100 }, { n: "Slack Off", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Trick Room", p: 0, t: "Psychic", c: "status", a: 100 }] },
    { name: "Slowking-Galar", ability: "Regenerator", type: ["Poison", "Psychic"], hp: 275, atk: 65, def: 80, spa: 110, spd: 110, spe: 30, sprite: "slowking-galar", moves: [{ n: "Sludge Bomb", p: 90, t: "Poison", c: "spec", a: 100 }, { n: "Psychic", p: 90, t: "Psychic", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Trick Room", p: 0, t: "Psychic", c: "status", a: 100 }] },
    { name: "Sableye", ability: "Prankster", type: ["Dark", "Ghost"], hp: 210, atk: 75, def: 75, spa: 65, spd: 65, spe: 50, sprite: "sableye", moves: [{ n: "Fake Out", p: 40, t: "Normal", c: "phys", a: 100 }, { n: "Knock Off", p: 65, t: "Dark", c: "phys", a: 100 }, { n: "Encore", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Taunt", p: 0, t: "Dark", c: "status", a: 100 }] },
    { name: "Shedinja", ability: "Wonder Guard", type: ["Bug", "Ghost"], hp: 1, atk: 90, def: 45, spa: 30, spd: 30, spe: 40, sprite: "shedinja", moves: [{ n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }, { n: "X-Scissor", p: 80, t: "Bug", c: "phys", a: 100 }, { n: "Shadow Sneak", p: 40, t: "Ghost", c: "phys", a: 100 }, { n: "Phantom Force", p: 90, t: "Ghost", c: "phys", a: 100 }] },
    { name: "Aggron", ability: "Sturdy", type: ["Steel", "Rock"], hp: 250, atk: 110, def: 180, spa: 60, spd: 60, spe: 50, sprite: "aggron", moves: [{ n: "Head Smash", p: 150, t: "Rock", c: "phys", a: 80 }, { n: "Heavy Slam", p: 100, t: "Steel", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Ice Punch", p: 75, t: "Ice", c: "phys", a: 100 }] },
    { name: "Arcanine", ability: "Intimidate", type: ["Fire"], hp: 255, atk: 110, def: 80, spa: 100, spd: 80, spe: 95, sprite: "arcanine", moves: [{ n: "Extreme Speed", p: 80, t: "Normal", c: "phys", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Flare Blitz", p: 120, t: "Fire", c: "phys", a: 100 }, { n: "Wild Charge", p: 90, t: "Electric", c: "phys", a: 100 }] },
    { name: "Armaldo", ability: "Tough Claws", type: ["Rock", "Bug"], hp: 255, atk: 125, def: 100, spa: 70, spd: 80, spe: 45, sprite: "armaldo", moves: [{ n: "Stone Edge", p: 100, t: "Rock", c: "phys", a: 80 }, { n: "X-Scissor", p: 80, t: "Bug", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Aqua Tail", p: 90, t: "Water", c: "phys", a: 90 }] },
    { name: "Blastoise", ability: "Rain Dish", type: ["Water"], hp: 255, atk: 83, def: 100, spa: 85, spd: 105, spe: 78, sprite: "blastoise", moves: [{ n: "Hydro Cannon", p: 150, t: "Water", c: "spec", a: 90 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Surf", p: 90, t: "Water", c: "spec", a: 100 }, { n: "Flash Cannon", p: 80, t: "Steel", c: "spec", a: 100 }] },
    { name: "Blaziken", ability: "Speed Boost", type: ["Fire", "Fighting"], hp: 235, atk: 120, def: 70, spa: 110, spd: 70, spe: 80, sprite: "blaziken", moves: [{ n: "Blaze Kick", p: 85, t: "Fire", c: "phys", a: 90 }, { n: "Sky Uppercut", p: 85, t: "Fighting", c: "phys", a: 90 }, { n: "Flare Blitz", p: 120, t: "Fire", c: "phys", a: 100 }, { n: "Brave Bird", p: 120, t: "Flying", c: "phys", a: 100 }] },
    { name: "Charizard", ability: "Solar Power", type: ["Fire", "Flying"], hp: 245, atk: 84, def: 78, spa: 109, spd: 85, spe: 100, sprite: "charizard", moves: [{ n: "Blast Burn", p: 150, t: "Fire", c: "spec", a: 90 }, { n: "Air Slash", p: 75, t: "Flying", c: "spec", a: 95 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Focus Blast", p: 120, t: "Fighting", c: "spec", a: 70 }] },
    { name: "Dragapult", ability: "Levitate", type: ["Dragon", "Ghost"], hp: 240, atk: 120, def: 75, spa: 100, spd: 75, spe: 142, sprite: "dragapult", moves: [{ n: "Dragon Dart", p: 100, t: "Dragon", c: "phys", a: 100 }, { n: "Phantom Force", p: 90, t: "Ghost", c: "phys", a: 100 }, { n: "U-turn", p: 70, t: "Bug", c: "phys", a: 100 }, { n: "Steel Wing", p: 70, t: "Steel", c: "phys", a: 90 }] },
    { name: "Dragonite", ability: "Multiscale", type: ["Dragon", "Flying"], hp: 255, atk: 134, def: 95, spa: 100, spd: 100, spe: 80, sprite: "dragonite", moves: [{ n: "Outrage", p: 120, t: "Dragon", c: "phys", a: 100 }, { n: "Extreme Speed", p: 80, t: "Normal", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Fire Punch", p: 75, t: "Fire", c: "phys", a: 100 }] },
    { name: "Excadrill", ability: "Mold Breaker", type: ["Ground", "Steel"], hp: 270, atk: 135, def: 60, spa: 50, spd: 65, spe: 88, sprite: "excadrill", moves: [{ n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Iron Head", p: 80, t: "Steel", c: "phys", a: 100 }, { n: "Rock Slide", p: 75, t: "Rock", c: "phys", a: 90 }, { n: "X-Scissor", p: 80, t: "Bug", c: "phys", a: 100 }] },
    { name: "Ferrothorn", ability: "Iron Barbs", type: ["Grass", "Steel"], hp: 245, atk: 94, def: 131, spa: 54, spd: 116, spe: 20, sprite: "ferrothorn", moves: [{ n: "Spikes", p: 0, t: "Ground", c: "status", a: 100 }, { n: "Stealth Rock", p: 0, t: "Rock", c: "status", a: 100 }, { n: "Leech Seed", p: 0, t: "Grass", c: "status", a: 90 }, { n: "Gyro Ball", p: 80, t: "Steel", c: "phys", a: 100 }] },
    { name: "Garchomp", ability: "Rough Skin", type: ["Dragon", "Ground"], hp: 255, atk: 130, def: 95, spa: 80, spd: 85, spe: 102, sprite: "garchomp", moves: [{ n: "Dragon Rush", p: 100, t: "Dragon", c: "phys", a: 75 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Stone Edge", p: 100, t: "Rock", c: "phys", a: 80 }, { n: "Crunch", p: 80, t: "Dark", c: "phys", a: 100 }] },
    { name: "Gardevoir", ability: "Pressure", type: ["Psychic", "Fairy"], hp: 230, atk: 65, def: 65, spa: 125, spd: 115, spe: 80, sprite: "gardevoir", moves: [{ n: "Psychic", p: 90, t: "Psychic", c: "spec", a: 100 }, { n: "Moonblast", p: 95, t: "Fairy", c: "spec", a: 100 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Mystical Fire", p: 75, t: "Fire", c: "spec", a: 100 }] },
    { name: "Gastrodon", ability: "Storm Drain", type: ["Water", "Ground"], hp: 275, atk: 83, def: 68, spa: 92, spd: 82, spe: 39, sprite: "gastrodon", moves: [{ n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }, { n: "Surf", p: 90, t: "Water", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Sludge Bomb", p: 90, t: "Poison", c: "spec", a: 100 }] },
    { name: "Gengar", ability: "Levitate", type: ["Ghost", "Poison"], hp: 205, atk: 65, def: 60, spa: 130, spd: 75, spe: 110, sprite: "gengar", moves: [{ n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Sludge Bomb", p: 90, t: "Poison", c: "spec", a: 100 }, { n: "Focus Blast", p: 120, t: "Fighting", c: "spec", a: 70 }, { n: "Dazzling Gleam", p: 80, t: "Fairy", c: "spec", a: 100 }] },
    { name: "Gliscor", ability: "Poison Heal", type: ["Ground", "Flying"], hp: 255, atk: 95, def: 125, spa: 45, spd: 75, spe: 95, sprite: "gliscor", moves: [{ n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Facade", p: 70, t: "Normal", c: "phys", a: 100 }, { n: "Knock Off", p: 65, t: "Dark", c: "phys", a: 100 }, { n: "Ice Fang", p: 65, t: "Ice", c: "phys", a: 95 }] },
    { name: "Golisopod", ability: "Tough Claws", type: ["Bug", "Water"], hp: 255, atk: 125, def: 140, spa: 60, spd: 90, spe: 40, sprite: "golisopod", moves: [{ n: "First Impression", p: 90, t: "Bug", c: "phys", a: 100 }, { n: "Liquidation", p: 85, t: "Water", c: "phys", a: 100 }, { n: "Sucker Punch", p: 70, t: "Dark", c: "phys", a: 100 }, { n: "Leech Life", p: 80, t: "Bug", c: "phys", a: 100 }] },
    { name: "Greninja", ability: "Protean", type: ["Water", "Dark"], hp: 230, atk: 95, def: 67, spa: 103, spd: 71, spe: 122, sprite: "greninja", moves: [{ n: "Water Shuriken", p: 40, t: "Water", c: "spec", a: 100 }, { n: "Dark Pulse", p: 80, t: "Dark", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Hydro Pump", p: 110, t: "Water", c: "spec", a: 80 }] },
    { name: "Gyarados", ability: "Intimidate", type: ["Water", "Flying"], hp: 260, atk: 125, def: 79, spa: 60, spd: 100, spe: 81, sprite: "gyarados", moves: [{ n: "Waterfall", p: 80, t: "Water", c: "phys", a: 100 }, { n: "Ice Fang", p: 65, t: "Ice", c: "phys", a: 95 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Bounce", p: 85, t: "Flying", c: "phys", a: 85 }] },
    { name: "Hydreigon", ability: "Levitate", type: ["Dark", "Dragon"], hp: 255, atk: 105, def: 90, spa: 125, spd: 90, spe: 98, sprite: "hydreigon", moves: [{ n: "Draco Meteor", p: 130, t: "Dragon", c: "spec", a: 90 }, { n: "Dark Pulse", p: 80, t: "Dark", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Flash Cannon", p: 80, t: "Steel", c: "spec", a: 100 }] },
    { name: "Infernape", ability: "Iron Fist", type: ["Fire", "Fighting"], hp: 235, atk: 104, def: 71, spa: 104, spd: 71, spe: 108, sprite: "infernape", moves: [{ n: "Flare Blitz", p: 120, t: "Fire", c: "phys", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Thunder Punch", p: 75, t: "Electric", c: "phys", a: 100 }, { n: "Mach Punch", p: 40, t: "Fighting", c: "phys", a: 100 }] },
    { name: "Lapras", ability: "Water Absorb", type: ["Water", "Ice"], hp: 295, atk: 85, def: 80, spa: 85, spd: 95, spe: 60, sprite: "lapras", moves: [{ n: "Surf", p: 90, t: "Water", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Thunderbolt", p: 90, t: "Electric", c: "spec", a: 100 }, { n: "Hydro Pump", p: 110, t: "Water", c: "spec", a: 80 }] },
    { name: "Lucario", ability: "Tough Claws", type: ["Fighting", "Steel"], hp: 220, atk: 110, def: 70, spa: 115, spd: 70, spe: 90, sprite: "lucario", moves: [{ n: "Aura Sphere", p: 80, t: "Fighting", c: "spec", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Extreme Speed", p: 80, t: "Normal", c: "phys", a: 100 }, { n: "Meteor Mash", p: 90, t: "Steel", c: "phys", a: 90 }] },
    { name: "Machamp", ability: "No Guard", type: ["Fighting"], hp: 260, atk: 130, def: 80, spa: 65, spd: 85, spe: 55, sprite: "machamp", moves: [{ n: "Dynamic Punch", p: 100, t: "Fighting", c: "phys", a: 50 }, { n: "Stone Edge", p: 100, t: "Rock", c: "phys", a: 80 }, { n: "Bullet Punch", p: 40, t: "Steel", c: "phys", a: 100 }, { n: "Ice Punch", p: 75, t: "Ice", c: "phys", a: 100 }] },
    { name: "Metagross", ability: "Tough Claws", type: ["Steel", "Psychic"], hp: 250, atk: 135, def: 130, spa: 95, spd: 90, spe: 70, sprite: "metagross", moves: [{ n: "Meteor Mash", p: 90, t: "Steel", c: "phys", a: 90 }, { n: "Zen Headbutt", p: 80, t: "Psychic", c: "phys", a: 90 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Bullet Punch", p: 40, t: "Steel", c: "phys", a: 100 }] },
    { name: "Mewtwo", ability: "Pressure", type: ["Psychic"], hp: 265, atk: 110, def: 90, spa: 154, spd: 90, spe: 130, sprite: "mewtwo", moves: [{ n: "Psystrike", p: 100, t: "Psychic", c: "spec", a: 100 }, { n: "Aura Sphere", p: 80, t: "Fighting", c: "spec", a: 100 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }] },
    { name: "Milotic", ability: "Pressure", type: ["Water"], hp: 260, atk: 60, def: 79, spa: 100, spd: 125, spe: 81, sprite: "milotic", moves: [{ n: "Surf", p: 90, t: "Water", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Hydro Pump", p: 110, t: "Water", c: "spec", a: 80 }, { n: "Dragon Pulse", p: 85, t: "Dragon", c: "spec", a: 100 }] },
    { name: "Mimikyu", ability: "Disguise", type: ["Ghost", "Fairy"], hp: 210, atk: 90, def: 80, spa: 50, spd: 105, spe: 96, sprite: "mimikyu", moves: [{ n: "Play Rough", p: 90, t: "Fairy", c: "phys", a: 90 }, { n: "Shadow Claw", p: 70, t: "Ghost", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Wood Hammer", p: 120, t: "Grass", c: "phys", a: 100 }] },
    { name: "Nidoking", ability: "Sheer Force", type: ["Poison", "Ground"], hp: 251, atk: 102, def: 77, spa: 85, spd: 75, spe: 85, sprite: "nidoking", moves: [{ n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }, { n: "Sludge Wave", p: 95, t: "Poison", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }] },
    { name: "Pikachu", ability: "Pressure", type: ["Electric"], hp: 185, atk: 55, def: 40, spa: 50, spd: 50, spe: 110, sprite: "pikachu", moves: [{ n: "Volt Tackle", p: 120, t: "Electric", c: "phys", a: 100 }, { n: "Thunderbolt", p: 90, t: "Electric", c: "spec", a: 100 }, { n: "Iron Tail", p: 100, t: "Steel", c: "phys", a: 75 }, { n: "Quick Attack", p: 40, t: "Normal", c: "phys", a: 100 }] },
    { name: "Reshiram", ability: "Pressure", type: ["Dragon", "Fire"], hp: 270, atk: 120, def: 100, spa: 150, spd: 120, spe: 90, sprite: "reshiram", moves: [{ n: "Blue Flare", p: 130, t: "Fire", c: "spec", a: 85 }, { n: "Draco Meteor", p: 130, t: "Dragon", c: "spec", a: 90 }, { n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }] },
    { name: "Roserade", ability: "Pressure", type: ["Grass", "Poison"], hp: 220, atk: 70, def: 65, spa: 125, spd: 105, spe: 90, sprite: "roserade", moves: [{ n: "Leaf Storm", p: 130, t: "Grass", c: "spec", a: 90 }, { n: "Sludge Bomb", p: 90, t: "Poison", c: "spec", a: 100 }, { n: "Giga Drain", p: 75, t: "Grass", c: "spec", a: 100 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }] },
    { name: "Salamence", ability: "Moxie", type: ["Dragon", "Flying"], hp: 250, atk: 135, def: 80, spa: 110, spd: 80, spe: 100, sprite: "salamence", moves: [{ n: "Dragon Claw", p: 80, t: "Dragon", c: "phys", a: 100 }, { n: "Hydro Pump", p: 110, t: "Water", c: "spec", a: 80 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }] },
    { name: "Sceptile", ability: "Unburden", type: ["Grass"], hp: 220, atk: 85, def: 65, spa: 105, spd: 85, spe: 120, sprite: "sceptile", moves: [{ n: "Leaf Blade", p: 90, t: "Grass", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Focus Blast", p: 120, t: "Fighting", c: "spec", a: 70 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }] },
    { name: "Scizor", ability: "Technician", type: ["Bug", "Steel"], hp: 240, atk: 130, def: 100, spa: 55, spd: 80, spe: 65, sprite: "scizor", moves: [{ n: "Bullet Punch", p: 40, t: "Steel", c: "phys", a: 100 }, { n: "X-Scissor", p: 80, t: "Bug", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Knock Off", p: 65, t: "Dark", c: "phys", a: 100 }] },
    { name: "Serperior", ability: "Contrary", type: ["Grass"], hp: 230, atk: 75, def: 95, spa: 75, spd: 95, spe: 113, sprite: "serperior", moves: [{ n: "Leaf Storm", p: 130, t: "Grass", c: "spec", a: 90 }, { n: "Dragon Pulse", p: 85, t: "Dragon", c: "spec", a: 100 }, { n: "Giga Drain", p: 75, t: "Grass", c: "spec", a: 100 }, { n: "Hyper Beam", p: 150, t: "Normal", c: "spec", a: 90 }] },
    { name: "Skarmory", ability: "Sturdy", type: ["Steel", "Flying"], hp: 240, atk: 80, def: 140, spa: 40, spd: 70, spe: 70, sprite: "skarmory", moves: [{ n: "Brave Bird", p: 120, t: "Flying", c: "phys", a: 100 }, { n: "Defog", p: 0, t: "Flying", c: "status", a: 100 }, { n: "Body Press", p: 80, t: "Fighting", c: "phys", a: 100 }, { n: "Spikes", p: 0, t: "Ground", c: "status", a: 100 }] },
    { name: "Snorlax", ability: "Thick Fat", type: ["Normal"], hp: 285, atk: 110, def: 65, spa: 65, spd: 110, spe: 30, sprite: "snorlax", moves: [{ n: "Body Slam", p: 85, t: "Normal", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Crunch", p: 80, t: "Dark", c: "phys", a: 100 }, { n: "Heavy Slam", p: 100, t: "Steel", c: "phys", a: 100 }] },
    { name: "Spiritomb", ability: "Pressure", type: ["Ghost", "Dark"], hp: 200, atk: 92, def: 108, spa: 92, spd: 108, spe: 35, sprite: "spiritomb", moves: [{ n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Dark Pulse", p: 80, t: "Dark", c: "spec", a: 100 }, { n: "Psychic", p: 90, t: "Psychic", c: "spec", a: 100 }, { n: "Sucker Punch", p: 70, t: "Dark", c: "phys", a: 100 }] },
    { name: "Swampert", ability: "Damp", type: ["Water", "Ground"], hp: 260, atk: 110, def: 90, spa: 85, spd: 90, spe: 60, sprite: "swampert", moves: [{ n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Surf", p: 90, t: "Water", c: "spec", a: 100 }, { n: "Waterfall", p: 80, t: "Water", c: "phys", a: 100 }, { n: "Ice Punch", p: 75, t: "Ice", c: "phys", a: 100 }] },
    { name: "Togekiss", ability: "Pressure", type: ["Fairy", "Flying"], hp: 250, atk: 50, def: 95, spa: 120, spd: 115, spe: 80, sprite: "togekiss", moves: [{ n: "Air Slash", p: 75, t: "Flying", c: "spec", a: 95 }, { n: "Dazzling Gleam", p: 80, t: "Fairy", c: "spec", a: 100 }, { n: "Aura Sphere", p: 80, t: "Fighting", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }] },
    { name: "Tyranitar", ability: "Sand Stream", type: ["Rock", "Dark"], hp: 260, atk: 134, def: 110, spa: 95, spd: 100, spe: 61, sprite: "tyranitar", moves: [{ n: "Stone Edge", p: 100, t: "Rock", c: "phys", a: 80 }, { n: "Crunch", p: 80, t: "Dark", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Ice Punch", p: 75, t: "Ice", c: "phys", a: 100 }] },
    { name: "Venusaur", ability: "Chlorophyll", type: ["Grass", "Poison"], hp: 250, atk: 82, def: 83, spa: 100, spd: 100, spe: 80, sprite: "venusaur", moves: [{ n: "Frenzy Plant", p: 150, t: "Grass", c: "spec", a: 90 }, { n: "Sludge Bomb", p: 90, t: "Poison", c: "spec", a: 100 }, { n: "Giga Drain", p: 75, t: "Grass", c: "spec", a: 100 }, { n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }] },
    { name: "Volcarona", ability: "Pressure", type: ["Bug", "Fire"], hp: 250, atk: 60, def: 65, spa: 135, spd: 105, spe: 100, sprite: "volcarona", moves: [{ n: "Fiery Dance", p: 80, t: "Fire", c: "spec", a: 100 }, { n: "Bug Buzz", p: 90, t: "Bug", c: "spec", a: 100 }, { n: "Giga Drain", p: 75, t: "Grass", c: "spec", a: 100 }, { n: "Hurricane", p: 110, t: "Flying", c: "spec", a: 70 }] },
    { name: "Zekrom", ability: "Pressure", type: ["Dragon", "Electric"], hp: 270, atk: 150, def: 120, spa: 120, spd: 100, spe: 90, sprite: "zekrom", moves: [{ n: "Bolt Strike", p: 130, t: "Electric", c: "phys", a: 85 }, { n: "Outrage", p: 120, t: "Dragon", c: "phys", a: 100 }, { n: "Dragon Claw", p: 80, t: "Dragon", c: "phys", a: 100 }, { n: "Fusion Bolt", p: 100, t: "Electric", c: "phys", a: 100 }] },
    { name: "Zoroark", ability: "Illusion", type: ["Dark"], hp: 220, atk: 105, def: 60, spa: 120, spd: 60, spe: 105, sprite: "zoroark", moves: [{ n: "Night Daze", p: 85, t: "Dark", c: "spec", a: 95 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Focus Blast", p: 120, t: "Fighting", c: "spec", a: 70 }] },
    { name: "Zoroark-Hisui", ability: "Illusion", type: ["Normal", "Ghost"], hp: 215, atk: 100, def: 60, spa: 125, spd: 60, spe: 110, sprite: "zoroark-hisui", moves: [{ n: "Hyper Voice", p: 90, t: "Normal", c: "spec", a: 100 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Focus Blast", p: 120, t: "Fighting", c: "spec", a: 70 }] },
    { name: "Sneasler", ability: "Unburden", type: ["Fighting", "Poison"], hp: 240, atk: 130, def: 60, spa: 40, spd: 80, spe: 120, sprite: "sneasler", moves: [{ n: "Fake Out", p: 40, t: "Normal", c: "phys", a: 100 }, { n: "Dire Claw", p: 80, t: "Poison", c: "phys", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "U-turn", p: 70, t: "Bug", c: "phys", a: 100 }] },
    { name: "Basculegion", ability: "Swift Swim", type: ["Water", "Ghost"], hp: 280, atk: 112, def: 65, spa: 80, spd: 75, spe: 78, sprite: "basculegion", moves: [{ n: "Wave Crash", p: 120, t: "Water", c: "phys", a: 100 }, { n: "Last Respects", p: 100, t: "Ghost", c: "phys", a: 100 }, { n: "Aqua Jet", p: 40, t: "Water", c: "phys", a: 100 }, { n: "Ice Fang", p: 65, t: "Ice", c: "phys", a: 95 }] },
    { name: "Houndstone", ability: "Sand Rush", type: ["Ghost"], hp: 242, atk: 101, def: 100, spa: 50, spd: 97, spe: 68, sprite: "houndstone", moves: [{ n: "Last Respects", p: 100, t: "Ghost", c: "phys", a: 100 }, { n: "Play Rough", p: 90, t: "Fairy", c: "phys", a: 90 }, { n: "Body Press", p: 80, t: "Fighting", c: "phys", a: 100 }, { n: "Shadow Sneak", p: 40, t: "Ghost", c: "phys", a: 100 }] },
    { name: "Whimsicott", ability: "Prankster", type: ["Grass", "Fairy"], hp: 220, atk: 67, def: 85, spa: 77, spd: 75, spe: 116, sprite: "whimsicott", moves: [{ n: "Tailwind", p: 0, t: "Flying", c: "status", a: 100 }, { n: "Encore", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Giga Drain", p: 75, t: "Grass", c: "spec", a: 100 }, { n: "Moonblast", p: 95, t: "Fairy", c: "spec", a: 100 }] },
    { name: "Murkrow", ability: "Prankster", type: ["Dark", "Flying"], hp: 220, atk: 85, def: 42, spa: 85, spd: 42, spe: 91, sprite: "murkrow", moves: [{ n: "Tailwind", p: 0, t: "Flying", c: "status", a: 100 }, { n: "Thunder Wave", p: 0, t: "Electric", c: "status", a: 90 }, { n: "Haze", p: 0, t: "Ice", c: "status", a: 100 }, { n: "Taunt", p: 0, t: "Dark", c: "status", a: 100 }] },
    { name: "Talonflame", ability: "Gale Wings", type: ["Fire", "Flying"], hp: 246, atk: 81, def: 71, spa: 74, spd: 69, spe: 126, sprite: "talonflame", moves: [{ n: "Dual Wingbeat", p: 80, t: "Flying", c: "phys", a: 90 }, { n: "Flame Wheel", p: 60, t: "Fire", c: "phys", a: 100 }, { n: "Tailwind", p: 0, t: "Flying", c: "status", a: 100 }, { n: "Brave Bird", p: 120, t: "Flying", c: "phys", a: 100 }] },
    { name: "Haxorus", ability: "Mold Breaker", type: ["Dragon"], hp: 240, atk: 147, def: 90, spa: 60, spd: 70, spe: 97, sprite: "haxorus", moves: [{ n: "Outrage", p: 120, t: "Dragon", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Dragon Dance", p: 0, t: "Dragon", c: "status", a: 100 }] },
    { name: "Garganacl", ability: "Sturdy", type: ["Rock"], hp: 300, atk: 100, def: 130, spa: 45, spd: 90, spe: 35, sprite: "garganacl", moves: [{ n: "Salt Cure", p: 100, t: "Rock", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Body Press", p: 80, t: "Fighting", c: "phys", a: 100 }, { n: "Iron Defense", p: 0, t: "Steel", c: "status", a: 100 }] },
    { name: "Gholdengo", ability: "Good as Gold", type: ["Steel", "Ghost"], hp: 245, atk: 60, def: 95, spa: 133, spd: 91, spe: 84, sprite: "gholdengo", moves: [{ n: "Make It Rain", p: 120, t: "Steel", c: "spec", a: 100 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Flash Cannon", p: 80, t: "Steel", c: "spec", a: 100 }, { n: "Nasty Plot", p: 0, t: "Dark", c: "status", a: 100 }] },
    { name: "Smeargle", ability: "Own Tempo", type: ["Normal"], hp: 250, atk: 20, def: 35, spa: 20, spd: 45, spe: 75, sprite: "smeargle", moves: [{ n: "Spore", p: 0, t: "Grass", c: "status", a: 100 }, { n: "Protect", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Baton Pass", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Chansey", ability: "Natural Cure", type: ["Normal"], hp: 350, atk: 15, def: 15, spa: 55, spd: 105, spe: 50, sprite: "chansey", moves: [{ n: "Toxic", p: 0, t: "Poison", c: "status", a: 90 }, { n: "Soft-Boiled", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Reflect", p: 0, t: "Psychic", c: "status", a: 100 }, { n: "Seismic Toss", p: 0, t: "Fighting", c: "phys", a: 100 }] },
    { name: "Scolipede", ability: "Speed Boost", type: ["Bug", "Poison"], hp: 230, atk: 100, def: 89, spa: 55, spd: 69, spe: 112, sprite: "scolipede", moves: [{ n: "Megahorn", p: 120, t: "Bug", c: "phys", a: 85 }, { n: "Poison Jab", p: 80, t: "Poison", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Clodsire", ability: "Water Absorb", type: ["Poison", "Ground"], hp: 360, atk: 75, def: 60, spa: 45, spd: 100, spe: 20, sprite: "clodsire", moves: [{ n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Poison Jab", p: 80, t: "Poison", c: "phys", a: 100 }, { n: "Yawn", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Toxic", p: 0, t: "Poison", c: "status", a: 90 }] },
    { name: "Amoonguss", ability: "Regenerator", type: ["Grass", "Poison"], hp: 270, atk: 85, def: 70, spa: 85, spd: 80, spe: 30, sprite: "amoonguss", moves: [{ n: "Spore", p: 0, t: "Grass", c: "status", a: 100 }, { n: "Giga Drain", p: 75, t: "Grass", c: "spec", a: 100 }, { n: "Sludge Bomb", p: 90, t: "Poison", c: "spec", a: 100 }, { n: "Rage Powder", p: 0, t: "Bug", c: "status", a: 100 }] },
    { name: "Aegislash", ability: "Stance Change", type: ["Steel", "Ghost"], hp: 230, atk: 50, def: 140, spa: 50, spd: 140, spe: 60, sprite: "aegislash", moves: [{ n: "King's Shield", p: 0, t: "Steel", c: "status", a: 100 }, { n: "Shadow Sneak", p: 40, t: "Ghost", c: "phys", a: 100 }, { n: "Iron Head", p: 80, t: "Steel", c: "phys", a: 100 }, { n: "Sacred Sword", p: 90, t: "Fighting", c: "phys", a: 100 }] },
    { name: "Breloom", ability: "Technician", type: ["Grass", "Fighting"], hp: 230, atk: 130, def: 80, spa: 60, spd: 60, spe: 70, sprite: "breloom", moves: [{ n: "Spore", p: 0, t: "Grass", c: "status", a: 100 }, { n: "Bullet Seed", p: 25, t: "Grass", c: "phys", a: 100 }, { n: "Mach Punch", p: 40, t: "Fighting", c: "phys", a: 100 }, { n: "Rock Tomb", p: 60, t: "Rock", c: "phys", a: 95 }] },
    { name: "Grimmsnarl", ability: "Prankster", type: ["Dark", "Fairy"], hp: 260, atk: 120, def: 65, spa: 95, spd: 75, spe: 60, sprite: "grimmsnarl", moves: [{ n: "Reflect", p: 0, t: "Psychic", c: "status", a: 100 }, { n: "Light Screen", p: 0, t: "Psychic", c: "status", a: 100 }, { n: "Spirit Break", p: 75, t: "Fairy", c: "phys", a: 100 }, { n: "False Surrender", p: 80, t: "Dark", c: "phys", a: 100 }] },
    { name: "Chandelure", ability: "Flash Fire", type: ["Ghost", "Fire"], hp: 230, atk: 55, def: 90, spa: 145, spd: 90, spe: 80, sprite: "chandelure", moves: [{ n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Energy Ball", p: 90, t: "Grass", c: "spec", a: 100 }, { n: "Psychic", p: 90, t: "Psychic", c: "spec", a: 100 }] },
    { name: "Mamoswine", ability: "Thick Fat", type: ["Ice", "Ground"], hp: 280, atk: 130, def: 80, spa: 70, spd: 60, spe: 80, sprite: "mamoswine", moves: [{ n: "Icicle Crash", p: 85, t: "Ice", c: "phys", a: 90 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Ice Shard", p: 40, t: "Ice", c: "phys", a: 100 }, { n: "Rock Slide", p: 75, t: "Rock", c: "phys", a: 90 }] },
    { name: "Sylveon", ability: "Pixilate", type: ["Fairy"], hp: 265, atk: 65, def: 65, spa: 110, spd: 130, spe: 60, sprite: "sylveon", moves: [{ n: "Hyper Voice", p: 90, t: "Normal", c: "spec", a: 100 }, { n: "Moonblast", p: 95, t: "Fairy", c: "spec", a: 100 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Psyshock", p: 80, t: "Psychic", c: "spec", a: 100 }] },
    { name: "Umbreon", ability: "Pressure", type: ["Dark"], hp: 265, atk: 65, def: 110, spa: 60, spd: 130, spe: 65, sprite: "umbreon", moves: [{ n: "Wish", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Toxic", p: 0, t: "Poison", c: "status", a: 90 }, { n: "Protect", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }] },
    { name: "Krookodile", ability: "Moxie", type: ["Ground", "Dark"], hp: 260, atk: 117, def: 80, spa: 65, spd: 70, spe: 92, sprite: "krookodile", moves: [{ n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Crunch", p: 80, t: "Dark", c: "phys", a: 100 }, { n: "Stone Edge", p: 100, t: "Rock", c: "phys", a: 80 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }] },
    { name: "Corviknight", ability: "Mirror Armor", type: ["Flying", "Steel"], hp: 265, atk: 87, def: 105, spa: 53, spd: 85, spe: 67, sprite: "corviknight", moves: [{ n: "Brave Bird", p: 120, t: "Flying", c: "phys", a: 100 }, { n: "Iron Head", p: 80, t: "Steel", c: "phys", a: 100 }, { n: "Roost", p: 0, t: "Flying", c: "status", a: 100 }, { n: "Body Press", p: 80, t: "Fighting", c: "phys", a: 100 }] },
    { name: "Inteleon", ability: "Sniper", type: ["Water"], hp: 240, atk: 85, def: 65, spa: 125, spd: 65, spe: 120, sprite: "inteleon", moves: [{ n: "Snipe Shot", p: 80, t: "Water", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Dark Pulse", p: 80, t: "Dark", c: "spec", a: 100 }, { n: "Air Slash", p: 75, t: "Flying", c: "spec", a: 95 }] },
    { name: "Toxtricity", ability: "Punk Rock", type: ["Electric", "Poison"], hp: 250, atk: 98, def: 70, spa: 114, spd: 70, spe: 75, sprite: "toxtricity", moves: [{ n: "Overdrive", p: 80, t: "Electric", c: "spec", a: 100 }, { n: "Sludge Wave", p: 95, t: "Poison", c: "spec", a: 100 }, { n: "Boomburst", p: 140, t: "Normal", c: "spec", a: 100 }, { n: "Volt Switch", p: 70, t: "Electric", c: "spec", a: 100 }] },
    { name: "Landorus-Therian", ability: "Intimidate", type: ["Ground", "Flying"], hp: 259, atk: 145, def: 90, spa: 105, spd: 80, spe: 91, sprite: "landorus-therian", moves: [{ n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Stone Edge", p: 100, t: "Rock", c: "phys", a: 80 }, { n: "U-turn", p: 70, t: "Bug", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Kingambit", ability: "Supreme Overlord", type: ["Dark", "Steel"], hp: 270, atk: 135, def: 120, spa: 60, spd: 85, spe: 50, sprite: "kingambit", moves: [{ n: "Kowtow Cleave", p: 85, t: "Dark", c: "phys", a: 100 }, { n: "Iron Head", p: 80, t: "Steel", c: "phys", a: 100 }, { n: "Sucker Punch", p: 70, t: "Dark", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Great Tusk", ability: "Protosynthesis", type: ["Ground", "Fighting"], hp: 285, atk: 131, def: 131, spa: 53, spd: 53, spe: 87, sprite: "greattusk", moves: [{ n: "Headlong Rush", p: 120, t: "Ground", c: "phys", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Rapid Spin", p: 50, t: "Normal", c: "phys", a: 100 }, { n: "Knock Off", p: 65, t: "Dark", c: "phys", a: 100 }] },
    { name: "Flutter Mane", ability: "Protosynthesis", type: ["Ghost", "Fairy"], hp: 225, atk: 55, def: 55, spa: 135, spd: 135, spe: 135, sprite: "fluttermane", moves: [{ n: "Moonblast", p: 95, t: "Fairy", c: "spec", a: 100 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Mystical Fire", p: 75, t: "Fire", c: "spec", a: 100 }, { n: "Thunderbolt", p: 90, t: "Electric", c: "spec", a: 100 }] },
    { name: "Iron Valiant", ability: "Quark Drive", type: ["Fairy", "Fighting"], hp: 244, atk: 130, def: 90, spa: 120, spd: 60, spe: 116, sprite: "ironvaliant", moves: [{ n: "Moonblast", p: 95, t: "Fairy", c: "spec", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Knock Off", p: 65, t: "Dark", c: "phys", a: 100 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }] },
    { name: "Toxapex", ability: "Regenerator", type: ["Poison", "Water"], hp: 220, atk: 63, def: 152, spa: 53, spd: 142, spe: 35, sprite: "toxapex", moves: [{ n: "Scald", p: 80, t: "Water", c: "spec", a: 100 }, { n: "Toxic", p: 0, t: "Poison", c: "status", a: 90 }, { n: "Recover", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Toxic Spikes", p: 0, t: "Poison", c: "status", a: 100 }] },
    { name: "Heatran", ability: "Flash Fire", type: ["Fire", "Steel"], hp: 261, atk: 90, def: 106, spa: 130, spd: 106, spe: 77, sprite: "heatran", moves: [{ n: "Magma Storm", p: 100, t: "Fire", c: "spec", a: 75 }, { n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }, { n: "Flash Cannon", p: 80, t: "Steel", c: "spec", a: 100 }, { n: "Toxic", p: 0, t: "Poison", c: "status", a: 90 }] },
    { name: "Volcanion", ability: "Water Absorb", type: ["Fire", "Water"], hp: 250, atk: 110, def: 120, spa: 130, spd: 90, spe: 70, sprite: "volcanion", moves: [{ n: "Steam Eruption", p: 110, t: "Water", c: "spec", a: 95 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }, { n: "Sludge Wave", p: 95, t: "Poison", c: "spec", a: 100 }] },
    { name: "Rotom-Wash", ability: "Levitate", type: ["Electric", "Water"], hp: 220, atk: 65, def: 107, spa: 105, spd: 107, spe: 86, sprite: "rotom-wash", moves: [{ n: "Hydro Pump", p: 110, t: "Water", c: "spec", a: 80 }, { n: "Volt Switch", p: 70, t: "Electric", c: "spec", a: 100 }, { n: "Thunderbolt", p: 90, t: "Electric", c: "spec", a: 100 }, { n: "Will-O-Wisp", p: 0, t: "Fire", c: "status", a: 85 }] },
    { name: "Zapdos", ability: "Static", type: ["Electric", "Flying"], hp: 260, atk: 90, def: 85, spa: 125, spd: 90, spe: 100, sprite: "zapdos", moves: [{ n: "Thunderbolt", p: 90, t: "Electric", c: "spec", a: 100 }, { n: "Hurricane", p: 110, t: "Flying", c: "spec", a: 70 }, { n: "Heat Wave", p: 95, t: "Fire", c: "spec", a: 90 }, { n: "Roost", p: 0, t: "Flying", c: "status", a: 100 }] },
    { name: "Clefable", ability: "Magic Guard", type: ["Fairy"], hp: 265, atk: 70, def: 73, spa: 95, spd: 90, spe: 60, sprite: "clefable", moves: [{ n: "Moonblast", p: 95, t: "Fairy", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Soft-Boiled", p: 0, t: "Normal", c: "status", a: 100 }, { n: "Thunderbolt", p: 90, t: "Electric", c: "spec", a: 100 }] },
    { name: "Slowbro", ability: "Regenerator", type: ["Water", "Psychic"], hp: 265, atk: 75, def: 110, spa: 100, spd: 80, spe: 30, sprite: "slowbro", moves: [{ n: "Scald", p: 80, t: "Water", c: "spec", a: 100 }, { n: "Psychic", p: 90, t: "Psychic", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Slack Off", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Weavile", ability: "Pressure", type: ["Dark", "Ice"], hp: 240, atk: 120, def: 65, spa: 45, spd: 85, spe: 125, sprite: "weavile", moves: [{ n: "Triple Axel", p: 100, t: "Ice", c: "phys", a: 90 }, { n: "Knock Off", p: 65, t: "Dark", c: "phys", a: 100 }, { n: "Ice Shard", p: 40, t: "Ice", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Baxcalibur", ability: "Thermal Exchange", type: ["Dragon", "Ice"], hp: 285, atk: 145, def: 92, spa: 75, spd: 86, spe: 87, sprite: "baxcalibur", moves: [{ n: "Glaive Rush", p: 120, t: "Dragon", c: "phys", a: 100 }, { n: "Icicle Crash", p: 85, t: "Ice", c: "phys", a: 90 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Dragon Dance", p: 0, t: "Dragon", c: "status", a: 100 }] },
    { name: "Meowscarada", ability: "Protean", type: ["Grass", "Dark"], hp: 246, atk: 110, def: 70, spa: 81, spd: 70, spe: 123, sprite: "meowscarada", moves: [{ n: "Flower Trick", p: 70, t: "Grass", c: "phys", a: 100 }, { n: "Knock Off", p: 65, t: "Dark", c: "phys", a: 100 }, { n: "Play Rough", p: 90, t: "Fairy", c: "phys", a: 90 }, { n: "U-turn", p: 70, t: "Bug", c: "phys", a: 100 }] },
    { name: "Skeledirge", ability: "Unaware", type: ["Fire", "Ghost"], hp: 274, atk: 75, def: 100, spa: 110, spd: 75, spe: 66, sprite: "skeledirge", moves: [{ n: "Torch Song", p: 80, t: "Fire", c: "spec", a: 100 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }, { n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }, { n: "Slack Off", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Quaquaval", ability: "Moxie", type: ["Water", "Fighting"], hp: 255, atk: 120, def: 80, spa: 85, spd: 75, spe: 85, sprite: "quaquaval", moves: [{ n: "Aqua Step", p: 80, t: "Water", c: "phys", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Ice Spinner", p: 80, t: "Ice", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Annihilape", ability: "Defiant", type: ["Fighting", "Ghost"], hp: 280, atk: 115, def: 80, spa: 50, spd: 90, spe: 90, sprite: "annihilape", moves: [{ n: "Rage Fist", p: 100, t: "Ghost", c: "phys", a: 100 }, { n: "Drain Punch", p: 75, t: "Fighting", c: "phys", a: 100 }, { n: "Bulk Up", p: 0, t: "Fighting", c: "status", a: 100 }, { n: "Ice Punch", p: 75, t: "Ice", c: "phys", a: 100 }] },
    { name: "Archaludon", ability: "Stamina", type: ["Steel", "Dragon"], hp: 260, atk: 105, def: 130, spa: 125, spd: 65, spe: 85, sprite: "archaludon", moves: [{ n: "Electro Shot", p: 130, t: "Electric", c: "spec", a: 100 }, { n: "Draco Meteor", p: 130, t: "Dragon", c: "spec", a: 90 }, { n: "Flash Cannon", p: 80, t: "Steel", c: "spec", a: 100 }, { n: "Body Press", p: 80, t: "Fighting", c: "phys", a: 100 }] },
    { name: "Raging Bolt", ability: "Protosynthesis", type: ["Electric", "Dragon"], hp: 295, atk: 73, def: 91, spa: 137, spd: 89, spe: 75, sprite: "ragingbolt", moves: [{ n: "Thunderclap", p: 70, t: "Electric", c: "spec", a: 100 }, { n: "Draco Meteor", p: 130, t: "Dragon", c: "spec", a: 90 }, { n: "Thunderbolt", p: 90, t: "Electric", c: "spec", a: 100 }, { n: "Calm Mind", p: 0, t: "Psychic", c: "status", a: 100 }] },
    { name: "Gouging Fire", ability: "Protosynthesis", type: ["Fire", "Dragon"], hp: 275, atk: 115, def: 121, spa: 65, spd: 93, spe: 91, sprite: "gougingfire", moves: [{ n: "Flare Blitz", p: 120, t: "Fire", c: "phys", a: 100 }, { n: "Dragon Claw", p: 80, t: "Dragon", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Dragon Dance", p: 0, t: "Dragon", c: "status", a: 100 }] },
    { name: "Iron Crown", ability: "Quark Drive", type: ["Steel", "Psychic"], hp: 260, atk: 72, def: 100, spa: 122, spd: 108, spe: 98, sprite: "ironcrown", moves: [{ n: "Tachyon Cutter", p: 100, t: "Steel", c: "spec", a: 100 }, { n: "Psychic", p: 90, t: "Psychic", c: "spec", a: 100 }, { n: "Focus Blast", p: 120, t: "Fighting", c: "spec", a: 70 }, { n: "Calm Mind", p: 0, t: "Psychic", c: "status", a: 100 }] },
    { name: "Iron Boulder", ability: "Quark Drive", type: ["Rock", "Psychic"], hp: 260, atk: 120, def: 80, spa: 68, spd: 108, spe: 124, sprite: "ironboulder", moves: [{ n: "Mighty Cleave", p: 95, t: "Rock", c: "phys", a: 100 }, { n: "Zen Headbutt", p: 80, t: "Psychic", c: "phys", a: 90 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Roaring Moon", ability: "Protosynthesis", type: ["Dragon", "Dark"], hp: 275, atk: 139, def: 71, spa: 55, spd: 101, spe: 119, sprite: "roaringmoon", moves: [{ n: "Knock Off", p: 65, t: "Dark", c: "phys", a: 100 }, { n: "Outrage", p: 120, t: "Dragon", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Dragon Dance", p: 0, t: "Dragon", c: "status", a: 100 }] },
    { name: "Iron Moth", ability: "Quark Drive", type: ["Fire", "Poison"], hp: 250, atk: 70, def: 60, spa: 140, spd: 110, spe: 110, sprite: "ironmoth", moves: [{ n: "Fiery Dance", p: 80, t: "Fire", c: "spec", a: 100 }, { n: "Sludge Wave", p: 95, t: "Poison", c: "spec", a: 100 }, { n: "Energy Ball", p: 90, t: "Grass", c: "spec", a: 100 }, { n: "Dazzling Gleam", p: 80, t: "Fairy", c: "spec", a: 100 }] },
    { name: "Iron Hands", ability: "Quark Drive", type: ["Fighting", "Electric"], hp: 324, atk: 140, def: 108, spa: 50, spd: 68, spe: 50, sprite: "ironhands", moves: [{ n: "Drain Punch", p: 75, t: "Fighting", c: "phys", a: 100 }, { n: "Wild Charge", p: 90, t: "Electric", c: "phys", a: 100 }, { n: "Ice Punch", p: 75, t: "Ice", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Chi-Yu", ability: "Beads of Ruin", type: ["Dark", "Fire"], hp: 225, atk: 80, def: 80, spa: 135, spd: 120, spe: 100, sprite: "chiyu", moves: [{ n: "Dark Pulse", p: 80, t: "Dark", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Overheat", p: 130, t: "Fire", c: "spec", a: 90 }, { n: "Nasty Plot", p: 0, t: "Dark", c: "status", a: 100 }] },
    { name: "Chien-Pao", ability: "Sword of Ruin", type: ["Dark", "Ice"], hp: 250, atk: 120, def: 80, spa: 90, spd: 65, spe: 135, sprite: "chienpao", moves: [{ n: "Icicle Crash", p: 85, t: "Ice", c: "phys", a: 90 }, { n: "Crunch", p: 80, t: "Dark", c: "phys", a: 100 }, { n: "Sacred Sword", p: 90, t: "Fighting", c: "phys", a: 100 }, { n: "Ice Shard", p: 40, t: "Ice", c: "phys", a: 100 }] },
    { name: "Ting-Lu", ability: "Vessel of Ruin", type: ["Dark", "Ground"], hp: 325, atk: 110, def: 125, spa: 55, spd: 80, spe: 45, sprite: "tinglu", moves: [{ n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Ruination", p: 90, t: "Dark", c: "spec", a: 90 }, { n: "Heavy Slam", p: 100, t: "Steel", c: "phys", a: 100 }, { n: "Body Press", p: 80, t: "Fighting", c: "phys", a: 100 }] },
    { name: "Palafin", ability: "Zero to Hero", type: ["Water"], hp: 270, atk: 160, def: 97, spa: 106, spd: 87, spe: 100, sprite: "palafin-hero", moves: [{ n: "Jet Punch", p: 60, t: "Water", c: "phys", a: 100 }, { n: "Wave Crash", p: 120, t: "Water", c: "phys", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Ice Punch", p: 75, t: "Ice", c: "phys", a: 100 }] },
    { name: "Ursaluna", ability: "Guts", type: ["Ground", "Normal"], hp: 300, atk: 140, def: 105, spa: 45, spd: 80, spe: 50, sprite: "ursaluna", moves: [{ n: "Facade", p: 70, t: "Normal", c: "phys", a: 100 }, { n: "Headlong Rush", p: 120, t: "Ground", c: "phys", a: 100 }, { n: "Fire Punch", p: 75, t: "Fire", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Ursaluna-Bloodmoon", ability: "Mind's Eye", type: ["Ground", "Normal"], hp: 283, atk: 70, def: 120, spa: 135, spd: 65, spe: 52, sprite: "ursaluna-bloodmoon", moves: [{ n: "Blood Moon", p: 140, t: "Normal", c: "spec", a: 100 }, { n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }, { n: "Vacuum Wave", p: 40, t: "Fighting", c: "spec", a: 100 }, { n: "Calm Mind", p: 0, t: "Psychic", c: "status", a: 100 }] },
    { name: "Ogerpon-Wellspring", ability: "Water Absorb", type: ["Grass", "Water"], hp: 250, atk: 120, def: 84, spa: 60, spd: 96, spe: 110, sprite: "ogerpon-wellspring", moves: [{ n: "Ivy Cudgel", p: 100, t: "Water", c: "phys", a: 100 }, { n: "Horn Leech", p: 75, t: "Grass", c: "phys", a: 100 }, { n: "Play Rough", p: 90, t: "Fairy", c: "phys", a: 90 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Dondozo", ability: "Unaware", type: ["Water"], hp: 320, atk: 100, def: 115, spa: 65, spd: 65, spe: 35, sprite: "dondozo", moves: [{ n: "Wave Crash", p: 120, t: "Water", c: "phys", a: 100 }, { n: "Earthquake", p: 100, t: "Ground", c: "phys", a: 100 }, { n: "Body Press", p: 80, t: "Fighting", c: "phys", a: 100 }, { n: "Rest", p: 0, t: "Psychic", c: "status", a: 100 }] },
    { name: "Cinderace", ability: "Libero", type: ["Fire"], hp: 250, atk: 116, def: 75, spa: 65, spd: 75, spe: 119, sprite: "cinderace", moves: [{ n: "Pyro Ball", p: 120, t: "Fire", c: "phys", a: 90 }, { n: "High Jump Kick", p: 130, t: "Fighting", c: "phys", a: 90 }, { n: "U-turn", p: 70, t: "Bug", c: "phys", a: 100 }, { n: "Sucker Punch", p: 70, t: "Dark", c: "phys", a: 100 }] },
    { name: "Rillaboom", ability: "Grassy Surge", type: ["Grass"], hp: 270, atk: 125, def: 90, spa: 60, spd: 70, spe: 85, sprite: "rillaboom", moves: [{ n: "Grassy Glide", p: 55, t: "Grass", c: "phys", a: 100 }, { n: "Wood Hammer", p: 120, t: "Grass", c: "phys", a: 100 }, { n: "Knock Off", p: 65, t: "Dark", c: "phys", a: 100 }, { n: "U-turn", p: 70, t: "Bug", c: "phys", a: 100 }] },
    { name: "Urshifu-Rapid-Strike", ability: "Unseen Fist", type: ["Fighting", "Water"], hp: 270, atk: 130, def: 100, spa: 63, spd: 60, spe: 97, sprite: "urshifu-rapidstrike", moves: [{ n: "Surging Strikes", p: 90, t: "Water", c: "phys", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Aqua Jet", p: 40, t: "Water", c: "phys", a: 100 }, { n: "U-turn", p: 70, t: "Bug", c: "phys", a: 100 }] },
    { name: "Tapu Koko", ability: "Electric Surge", type: ["Electric", "Fairy"], hp: 240, atk: 115, def: 85, spa: 95, spd: 75, spe: 130, sprite: "tapukoko", moves: [{ n: "Thunderbolt", p: 90, t: "Electric", c: "spec", a: 100 }, { n: "Dazzling Gleam", p: 80, t: "Fairy", c: "spec", a: 100 }, { n: "Volt Switch", p: 70, t: "Electric", c: "spec", a: 100 }, { n: "Roost", p: 0, t: "Flying", c: "status", a: 100 }] },
    { name: "Tapu Lele", ability: "Psychic Surge", type: ["Psychic", "Fairy"], hp: 240, atk: 85, def: 75, spa: 130, spd: 115, spe: 95, sprite: "tapulele", moves: [{ n: "Psychic", p: 90, t: "Psychic", c: "spec", a: 100 }, { n: "Moonblast", p: 95, t: "Fairy", c: "spec", a: 100 }, { n: "Focus Blast", p: 120, t: "Fighting", c: "spec", a: 70 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }] },
    { name: "Kartana", ability: "Beast Boost", type: ["Grass", "Steel"], hp: 229, atk: 181, def: 131, spa: 59, spd: 31, spe: 109, sprite: "kartana", moves: [{ n: "Leaf Blade", p: 90, t: "Grass", c: "phys", a: 100 }, { n: "Smart Strike", p: 70, t: "Steel", c: "phys", a: 100 }, { n: "Sacred Sword", p: 90, t: "Fighting", c: "phys", a: 100 }, { n: "Swords Dance", p: 0, t: "Normal", c: "status", a: 100 }] },
    { name: "Magnezone", ability: "Magnet Pull", type: ["Electric", "Steel"], hp: 240, atk: 70, def: 115, spa: 130, spd: 90, spe: 60, sprite: "magnezone", moves: [{ n: "Thunderbolt", p: 90, t: "Electric", c: "spec", a: 100 }, { n: "Flash Cannon", p: 80, t: "Steel", c: "spec", a: 100 }, { n: "Volt Switch", p: 70, t: "Electric", c: "spec", a: 100 }, { n: "Body Press", p: 80, t: "Fighting", c: "phys", a: 100 }] },
    { name: "Pelipper", ability: "Drizzle", type: ["Water", "Flying"], hp: 230, atk: 50, def: 100, spa: 95, spd: 70, spe: 65, sprite: "pelipper", moves: [{ n: "Hurricane", p: 110, t: "Flying", c: "spec", a: 70 }, { n: "Surf", p: 90, t: "Water", c: "spec", a: 100 }, { n: "Roost", p: 0, t: "Flying", c: "status", a: 100 }, { n: "U-turn", p: 70, t: "Bug", c: "phys", a: 100 }] },
    { name: "Barraskewda", ability: "Swift Swim", type: ["Water"], hp: 231, atk: 123, def: 60, spa: 60, spd: 50, spe: 136, sprite: "barraskewda", moves: [{ n: "Liquidation", p: 85, t: "Water", c: "phys", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Aqua Jet", p: 40, t: "Water", c: "phys", a: 100 }, { n: "Crunch", p: 80, t: "Dark", c: "phys", a: 100 }] },
    { name: "Torkoal", ability: "Drought", type: ["Fire"], hp: 240, atk: 85, def: 140, spa: 85, spd: 70, spe: 20, sprite: "torkoal", moves: [{ n: "Eruption", p: 150, t: "Fire", c: "spec", a: 100 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }, { n: "Body Press", p: 80, t: "Fighting", c: "phys", a: 100 }] },
    { name: "Walking Wake", ability: "Protosynthesis", type: ["Water", "Dragon"], hp: 269, atk: 83, def: 91, spa: 125, spd: 83, spe: 109, sprite: "walkingwake", moves: [{ n: "Hydro Steam", p: 80, t: "Water", c: "spec", a: 100 }, { n: "Draco Meteor", p: 130, t: "Dragon", c: "spec", a: 90 }, { n: "Flamethrower", p: 90, t: "Fire", c: "spec", a: 100 }, { n: "Dragon Pulse", p: 85, t: "Dragon", c: "spec", a: 100 }] },
    { name: "Darkrai", ability: "Bad Dreams", type: ["Dark"], hp: 240, atk: 90, def: 90, spa: 135, spd: 90, spe: 125, sprite: "darkrai", moves: [{ n: "Dark Pulse", p: 80, t: "Dark", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Sludge Bomb", p: 90, t: "Poison", c: "spec", a: 100 }, { n: "Nasty Plot", p: 0, t: "Dark", c: "status", a: 100 }] },
    { name: "Kyurem", ability: "Pressure", type: ["Dragon", "Ice"], hp: 295, atk: 130, def: 90, spa: 130, spd: 90, spe: 95, sprite: "kyurem", moves: [{ n: "Freeze-Dry", p: 70, t: "Ice", c: "spec", a: 100 }, { n: "Draco Meteor", p: 130, t: "Dragon", c: "spec", a: 90 }, { n: "Earth Power", p: 90, t: "Ground", c: "spec", a: 100 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }] },
    { name: "Zamazenta", ability: "Dauntless Shield", type: ["Fighting"], hp: 262, atk: 120, def: 115, spa: 80, spd: 115, spe: 138, sprite: "zamazenta", moves: [{ n: "Body Press", p: 80, t: "Fighting", c: "phys", a: 100 }, { n: "Close Combat", p: 120, t: "Fighting", c: "phys", a: 100 }, { n: "Crunch", p: 80, t: "Dark", c: "phys", a: 100 }, { n: "Iron Defense", p: 0, t: "Steel", c: "status", a: 100 }] },
    { name: "Deoxys-Speed", ability: "Pressure", type: ["Psychic"], hp: 220, atk: 95, def: 90, spa: 95, spd: 90, spe: 180, sprite: "deoxys-speed", moves: [{ n: "Psycho Boost", p: 140, t: "Psychic", c: "spec", a: 90 }, { n: "Ice Beam", p: 90, t: "Ice", c: "spec", a: 100 }, { n: "Focus Blast", p: 120, t: "Fighting", c: "spec", a: 70 }, { n: "Shadow Ball", p: 80, t: "Ghost", c: "spec", a: 100 }] },
    { name: "Rayquaza", ability: "Air Lock", type: ["Dragon", "Flying"], hp: 275, atk: 150, def: 90, spa: 150, spd: 90, spe: 95, sprite: "rayquaza", moves: [{ n: "Dragon Ascent", p: 120, t: "Flying", c: "phys", a: 100 }, { n: "Extreme Speed", p: 80, t: "Normal", c: "phys", a: 100 }, { n: "Outrage", p: 120, t: "Dragon", c: "phys", a: 100 }, { n: "Dragon Dance", p: 0, t: "Dragon", c: "status", a: 100 }] }
];

POKEDEX.sort((a, b) => a.name.localeCompare(b.name));

// ============================================================================
// [4] MESTRES ADVERSÁRIOS E VARIÁVEIS GLOBAIS DA BATALHA / HAZARDS / CLIMA / TERRENO
// ============================================================================
const MASTERS = [
    { name: "Red", sprite: "red", team: ["Pikachu", "Charizard", "Blastoise", "Venusaur", "Lapras", "Snorlax"], giveItems: false },
    { name: "Cynthia", sprite: "cynthia", team: ["Spiritomb", "Milotic", "Garchomp", "Togekiss", "Roserade", "Lucario"], giveItems: false },
    { name: "Steven", sprite: "steven", team: ["Metagross", "Aggron", "Skarmory", "Armaldo", "Excadrill", "Salamence"], giveItems: false },
    { name: "Giovanni", sprite: "giovanni", team: ["Nidoking", "Tyranitar", "Garchomp", "Aggron", "Excadrill", "Machamp"], giveItems: false },
    { name: "Guzma", sprite: "guzma", team: ["Golisopod", "Scizor", "Volcarona", "Armaldo", "Shedinja", "Mimikyu"], giveItems: false },
    { name: "N", sprite: "n", team: ["Zoroark", "Zekrom", "Reshiram", "Hydreigon", "Gastrodon", "Ferrothorn"], giveItems: false },
    { name: "Lance", sprite: "lance", team: ["Dragonite", "Gyarados", "Charizard", "Salamence", "Haxorus", "Garchomp"], giveItems: false },
    { name: "Iris", sprite: "iris", team: ["Haxorus", "Hydreigon", "Aggron", "Lapras", "Salamence", "Excadrill"], giveItems: false },
    { name: "Archie", sprite: "archie", team: ["Pelipper", "Barraskewda", "Urshifu-Rapid-Strike", "Archaludon", "Ferrothorn", "Zapdos"], giveItems: true },
    { name: "Maxie", sprite: "maxie", team: ["Torkoal", "Walking Wake", "Flutter Mane", "Gouging Fire", "Great Tusk", "Venusaur"], giveItems: true },
    { name: "Paul", sprite: "paul", team: ["Toxapex", "Gliscor", "Corviknight", "Garchomp", "Weavile", "Magnezone"], giveItems: true },
    { name: "Volo", sprite: "volo", team: ["Spiritomb", "Roserade", "Togekiss", "Garchomp", "Lucario", "Arcanine"], giveItems: true }
];

let playerTeam = [];
let enemyTeam = [];
let pIdx = 0;
let pIdx2 = -1;
let eIdx = 0;
let eIdx2 = -1;
let forceSwitch = false;
let forceSwitchSlot = 0;
let forceSwitchNeedsEnemyTurn = false;
let isTurnProcessing = false;
let chosenTrainer = "";
let enemyMaster = null;
let weather = { name: "none", turns: 0 };
let terrain = { name: "none", turns: 0 };
let trickRoomTurns = 0;
let playerTailwindTurns = 0;
let enemyTailwindTurns = 0;
let batonPassMods = null;

// Controle de Teralização e Formato Single / Double (2v2 apenas para treinadores)
let selectedBattleFormat = "single";
let isDoubleBattle = false;
let playerTeraUsed = false;
let enemyTeraUsed = false;
let teraArmed = false;

// Controle de fila de ações em Batalha Dupla
let doubleActiveSlot = 0;
let doubleSelectedTarget = 0;
let pendingDoubleActions = [];
let pendingDoubleQueue = [];
let doubleActionWasPivot = false;

// Hazards de campo (lado do jogador e lado do inimigo)
let playerHazards = { stealthRock: false, spikes: 0, toxicSpikes: 0 };
let enemyHazards = { stealthRock: false, spikes: 0, toxicSpikes: 0 };

// Variáveis do Modo Torre, Boss Rush e Battle Factory
let isTowerMode = false;
let towerFloor = 1;

let isBossRushMode = false;
let bossRushIndex = 0;
const BOSS_RUSH_ORDER = ["Lance", "Steven", "Cynthia", "Red", "Volo"];

let isFactoryMode = false;
let factoryRound = 1;
let pendingFactoryDraftPoke = null;

const SOUND_MOVES = ["Overdrive", "Boomburst", "Hyper Voice", "Torch Song"];

// ============================================================================
// [4.5] SISTEMA DE MÚSICA CHIPTUNE (WEB AUDIO API) COM PAUSA / PLAY
// ============================================================================
const BgMusic = {
    ctx: null,
    isPlaying: false,
    isMuted: false,
    mode: "menu",
    timer: null,
    step: 0,

    menuNotes: [
        261.63, 329.63, 392.00, 523.25, 493.88, 392.00, 329.63, 293.66,
        293.66, 349.23, 440.00, 587.33, 523.25, 440.00, 392.00, 329.63
    ],
    battleNotes: [
        164.81, 164.81, 196.00, 220.00, 246.94, 220.00, 196.00, 164.81,
        146.83, 146.83, 174.61, 196.00, 220.00, 196.00, 174.61, 146.83,
        130.81, 164.81, 196.00, 261.63, 246.94, 196.00, 164.81, 130.81,
        146.83, 185.00, 220.00, 293.66, 261.63, 220.00, 196.00, 246.94
    ],

    initContext() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }
        if (this.ctx && this.ctx.state === "suspended") {
            this.ctx.resume();
        }
    },

    start(mode = "menu") {
        this.mode = mode;
        if (this.isMuted) return;
        this.initContext();
        if (!this.ctx) return;

        if (this.isPlaying) return;
        this.isPlaying = true;
        this.step = 0;

        const tick = () => {
            if (!this.isPlaying || this.isMuted) return;
            this.playStep();
            const tempo = this.mode === "battle" ? 175 : 270;
            this.timer = setTimeout(tick, tempo);
        };
        tick();
    },

    stop() {
        this.isPlaying = false;
        if (this.timer) {
            clearTimeout(this.timer);
            this.timer = null;
        }
    },

    setMode(newMode) {
        if (this.mode !== newMode) {
            this.mode = newMode;
            this.step = 0;
        }
        if (!this.isMuted && !this.isPlaying) {
            this.start(newMode);
        }
    },

    toggle() {
        this.isMuted = !this.isMuted;
        const btn = document.getElementById("music-toggle-btn");
        if (this.isMuted) {
            this.stop();
            if (btn) {
                btn.innerText = "🔇 Música: OFF";
                btn.classList.add("muted");
            }
        } else {
            if (btn) {
                btn.innerText = "🔊 Música: ON";
                btn.classList.remove("muted");
            }
            this.start(this.mode);
        }
    },

    playStep() {
        if (!this.ctx || this.isMuted) return;
        const notes = this.mode === "battle" ? this.battleNotes : this.menuNotes;
        const freq = notes[this.step % notes.length];
        this.step++;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = this.mode === "battle" ? "square" : "triangle";
        osc.frequency.setValueAtTime(freq, now);

        const vol = this.mode === "battle" ? 0.025 : 0.035;
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.17);
    }
};

function toggleMusic() {
    BgMusic.toggle();
}

// ============================================================================
// [5] SISTEMA DE IMAGENS DE EMERGÊNCIA (FALLBACK ANTI-BLOQUEIO DE REDE)
// ============================================================================
function getFallbackSVG(label, bgColor = "#3b82f6") {
    const initials = label.substring(0, 2).toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="${bgColor}"/><circle cx="40" cy="40" r="32" fill="rgba(255,255,255,0.12)"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="bold" font-size="26">${initials}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// ============================================================================
// [6] TELAS DE SELEÇÃO (TREINADOR, POKÉDEX, OPONENTE E MODOS ESPECIAIS)
// ============================================================================
function init() {
    const tGrid = document.getElementById("trainer-grid");
    if (!tGrid) return;
    tGrid.innerHTML = "";

    document.body.addEventListener("click", () => {
        if (!BgMusic.isPlaying && !BgMusic.isMuted) {
            BgMusic.start(BgMusic.mode);
        }
    }, { once: true });

    TRAINERS.forEach((t) => {
        const div = document.createElement("div");
        div.className = "option-card";
        const fallback = getFallbackSVG(t, "#2563eb");

        const img = document.createElement("img");
        img.src = `https://play.pokemonshowdown.com/sprites/trainers/${t}.png`;
        img.alt = t;
        img.onerror = () => {
            img.onerror = null;
            img.src = fallback;
        };

        const p = document.createElement("p");
        p.style.textTransform = "capitalize";
        p.style.fontWeight = "700";
        p.style.margin = "4px 0 0 0";
        p.textContent = t;

        div.appendChild(img);
        div.appendChild(p);
        div.onclick = () => {
            chosenTrainer = t;
            BgMusic.setMode("menu");
            selectPokeScreen();
        };
        tGrid.appendChild(div);
    });
}

function returnToMenu() {
    const modal = document.getElementById("mode-modal");
    if (modal) modal.style.display = "none";

    const banner = document.getElementById("end-banner");
    if (banner) banner.style.display = "none";

    const battleScreen = document.getElementById("battle-screen");
    const pokeScreen = document.getElementById("poke-screen");
    const oppScreen = document.getElementById("opponent-screen");
    const trainerScreen = document.getElementById("trainer-screen");

    if (battleScreen) battleScreen.classList.remove("active-screen");
    if (oppScreen) oppScreen.classList.remove("active-screen");
    if (trainerScreen) trainerScreen.classList.remove("active-screen");

    isTowerMode = false;
    isBossRushMode = false;
    isFactoryMode = false;
    isDoubleBattle = false;
    isTurnProcessing = false;
    forceSwitch = false;
    forceSwitchSlot = 0;
    forceSwitchNeedsEnemyTurn = false;

    // Restaura equipe do jogador caso tenha sido usada na Battle Factory
    playerTeam = [];
    const builderTitle = document.getElementById("builder-title");
    if (builderTitle) builderTitle.innerText = "MONTE SUA EQUIPE (0/6)";
    const nextBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("next-btn"));
    if (nextBtn) nextBtn.disabled = true;

    BgMusic.setMode("menu");

    if (pokeScreen) {
        pokeScreen.classList.add("active-screen");
        renderPokedexCards(POKEDEX);
    } else if (trainerScreen) {
        trainerScreen.classList.add("active-screen");
    }
}

function selectPokeScreen() {
    const trainerScreen = document.getElementById("trainer-screen");
    const pokeScreen = document.getElementById("poke-screen");
    if (trainerScreen) trainerScreen.classList.remove("active-screen");
    if (pokeScreen) pokeScreen.classList.add("active-screen");
    renderPokedexCards(POKEDEX);
}

function renderPokedexCards(list) {
    const pGrid = document.getElementById("poke-grid");
    if (!pGrid) return;
    pGrid.innerHTML = "";

    list.forEach((p) => {
        const originalIdx = POKEDEX.findIndex((x) => x.name === p.name);
        const savedPoke = playerTeam.find((x) => x.name === p.name);
        const isSelected = Boolean(savedPoke);

        const div = document.createElement("div");
        div.className = `option-card ${isSelected ? "selected" : ""}`;
        div.id = `card-${originalIdx}`;

        const fallback = getFallbackSVG(p.name, TYPE_COLORS[p.type[0]] || "#475569");
        const img = document.createElement("img");
        img.src = `https://play.pokemonshowdown.com/sprites/gen5ani/${p.sprite}.gif`;
        img.alt = p.name;
        img.onerror = () => {
            img.onerror = () => {
                img.onerror = null;
                img.src = fallback;
            };
            img.src = `https://play.pokemonshowdown.com/sprites/gen5/${p.sprite}.png`;
        };

        const infoDiv = document.createElement("div");
        infoDiv.innerHTML = `<div class="poke-name">${p.name}</div><small class="poke-ability">${p.ability}</small>`;

        const typesDiv = document.createElement("div");
        typesDiv.innerHTML = p.type.map((t) => `<span class="type-badge" style="background:${TYPE_COLORS[t] || "#555"}">${t}</span>`).join("");

        const select = document.createElement("select");
        select.id = `item-${originalIdx}`;
        select.className = "item-select";
        select.innerHTML = ITEMS.map((i) => `<option value="${i.id}" ${savedPoke && savedPoke.item === i.id ? "selected" : ""}>${i.name}</option>`).join("");
        select.onclick = (e) => e.stopPropagation();
        select.onchange = () => updateSelectedItem(p.name, select.value);

        const currentTera = savedPoke ? savedPoke.teraType : p.type[0];
        const teraSelect = document.createElement("select");
        teraSelect.id = `tera-${originalIdx}`;
        teraSelect.className = "item-select tera-select";
        teraSelect.innerHTML = ALL_TYPES.map((t) => `<option value="${t}" ${currentTera === t ? "selected" : ""}>💎 Tera: ${t}</option>`).join("");
        teraSelect.onclick = (e) => e.stopPropagation();
        teraSelect.onchange = () => updateSelectedTera(p.name, teraSelect.value);

        div.appendChild(img);
        div.appendChild(infoDiv);
        div.appendChild(typesDiv);
        div.appendChild(select);
        div.appendChild(teraSelect);

        div.onclick = () => togglePoke(p, originalIdx);
        pGrid.appendChild(div);
    });
}

function filterPokedex() {
    const searchInput = /** @type {HTMLInputElement | null} */ (document.getElementById("poke-search"));
    const term = searchInput ? searchInput.value.toLowerCase() : "";
    const filtered = POKEDEX.filter((p) =>
        p.name.toLowerCase().includes(term) ||
        p.ability.toLowerCase().includes(term) ||
        p.type.some((t) => t.toLowerCase().includes(term))
    );
    renderPokedexCards(filtered);
}

function updateSelectedItem(pokeName, itemVal) {
    const found = playerTeam.find((x) => x.name === pokeName);
    if (found) found.item = itemVal;
}

function updateSelectedTera(pokeName, teraVal) {
    const found = playerTeam.find((x) => x.name === pokeName);
    if (found) found.teraType = teraVal;
}

function createBattlePokemon(basePoke, item = "none", teraType = null) {
    return {
        ...JSON.parse(JSON.stringify(basePoke)),
        originalTypes: [...basePoke.type],
        teraType: teraType || basePoke.type[0],
        isTerastallized: false,
        maxHp: basePoke.hp,
        item: item,
        sleep: 0,
        protect: false,
        kingsShield: false,
        poison: false,
        badlyPoisoned: false,
        toxicCounter: 1,
        burn: false,
        paralyzed: false,
        frozen: false,
        reflect: 0,
        drowsy: 0,
        flinch: false,
        firstTurn: true,
        taunt: 0,
        encore: 0,
        lastMove: null,
        choiceLockedMove: null,
        hasActedThisTurn: false,
        shieldActivated: false,
        disguiseIntact: true,
        leechSeeded: false,
        paradoxBoost: null,
        unburdenActive: false,
        illusionDisguise: null,
        helpingHandBoost: false,
        ragePowderActive: false,
        _faintProcessed: false
    };
}

function togglePoke(p, idx) {
    const selectEl = /** @type {HTMLSelectElement | null} */ (document.getElementById(`item-${idx}`));
    const teraEl = /** @type {HTMLSelectElement | null} */ (document.getElementById(`tera-${idx}`));
    const item = selectEl ? selectEl.value : "none";
    const teraType = teraEl ? teraEl.value : p.type[0];
    const found = playerTeam.findIndex((x) => x.name === p.name);
    const card = document.getElementById(`card-${idx}`);

    if (found > -1) {
        playerTeam.splice(found, 1);
        if (card) card.classList.remove("selected");
    } else if (playerTeam.length < 6) {
        playerTeam.push(createBattlePokemon(p, item, teraType));
        if (card) card.classList.add("selected");
    }

    const builderTitle = document.getElementById("builder-title");
    if (builderTitle) builderTitle.innerText = `MONTE SUA EQUIPE (${playerTeam.length}/6)`;

    const nextBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("next-btn"));
    if (nextBtn) nextBtn.disabled = playerTeam.length === 0;
}

function setBattleFormat(format) {
    selectedBattleFormat = format;
    const sBtn = document.getElementById("format-single-btn");
    const dBtn = document.getElementById("format-double-btn");
    if (sBtn) sBtn.classList.toggle("active", format === "single");
    if (dBtn) dBtn.classList.toggle("active", format === "double");
}

function showOpponentScreen() {
    const pokeScreen = document.getElementById("poke-screen");
    const oppScreen = document.getElementById("opponent-screen");
    if (pokeScreen) pokeScreen.classList.remove("active-screen");
    if (oppScreen) oppScreen.classList.add("active-screen");

    const oGrid = document.getElementById("opponent-grid");
    if (!oGrid) return;
    oGrid.innerHTML = "";

    // 1. Card Especial: Torre de Batalha (sempre Single)
    const towerDiv = document.createElement("div");
    towerDiv.className = "option-card tower-card";
    const towerFallback = getFallbackSVG("BT", "#f59e0b");
    const towerImg = document.createElement("img");
    towerImg.src = "https://play.pokemonshowdown.com/sprites/trainers/palmer.png";
    towerImg.alt = "Torre de Batalha";
    towerImg.onerror = () => {
        towerImg.onerror = null;
        towerImg.src = towerFallback;
    };
    const towerInfo = document.createElement("div");
    towerInfo.innerHTML = `<h3 style="margin:6px 0 4px 0; color:#fbbf24;">TORRE DE BATALHA</h3><small style="color:#fde68a; font-size:11px; line-height:1.4;">Desafio infinito (1v1)! Enfrente treinadores aleatórios em sequência e cure 50% do HP a cada andar.</small>`;
    towerDiv.appendChild(towerImg);
    towerDiv.appendChild(towerInfo);
    towerDiv.onclick = () => startTowerMode();
    oGrid.appendChild(towerDiv);

    // 2. Card Especial: Boss Rush (Liga dos Campeões - sempre Single)
    const rushDiv = document.createElement("div");
    rushDiv.className = "option-card rush-card";
    const rushFallback = getFallbackSVG("BR", "#e11d48");
    const rushImg = document.createElement("img");
    rushImg.src = "https://play.pokemonshowdown.com/sprites/trainers/alder.png";
    rushImg.alt = "Boss Rush";
    rushImg.onerror = () => {
        rushImg.onerror = null;
        rushImg.src = rushFallback;
    };
    const rushInfo = document.createElement("div");
    rushInfo.innerHTML = `<h3 style="margin:6px 0 4px 0; color:#fb7185;">BOSS RUSH</h3><small style="color:#fecdd3; font-size:11px; line-height:1.4;">Enfrente Lance, Steven, Cynthia, Red e Volo em sequência (1v1)! Escolha 1 bônus de cura após cada vitória.</small>`;
    rushDiv.appendChild(rushImg);
    rushDiv.appendChild(rushInfo);
    rushDiv.onclick = () => startBossRushMode();
    oGrid.appendChild(rushDiv);

    // 3. Card Especial: Battle Factory (Draft / Roubo de Equipe - sempre Single)
    const factoryDiv = document.createElement("div");
    factoryDiv.className = "option-card factory-card";
    const factoryFallback = getFallbackSVG("BF", "#06b6d4");
    const factoryImg = document.createElement("img");
    factoryImg.src = "https://play.pokemonshowdown.com/sprites/trainers/noland.png";
    factoryImg.alt = "Battle Factory";
    factoryImg.onerror = () => {
        factoryImg.onerror = null;
        factoryImg.src = factoryFallback;
    };
    const factoryInfo = document.createElement("div");
    factoryInfo.innerHTML = `<h3 style="margin:6px 0 4px 0; color:#22d3ee;">BATTLE FACTORY</h3><small style="color:#cffafe; font-size:11px; line-height:1.4;">Comece com 3 Pokémon aleatórios (1v1) e recrute 1 Pokémon do adversário derrotado após cada luta!</small>`;
    factoryDiv.appendChild(factoryImg);
    factoryDiv.appendChild(factoryInfo);
    factoryDiv.onclick = () => startBattleFactoryMode();
    oGrid.appendChild(factoryDiv);

    // 4. Cards dos Mestres Tradicionais e Novos (suportam Single 1v1 ou Double 2v2)
    MASTERS.forEach((m) => {
        const div = document.createElement("div");
        div.className = "option-card";
        const previewTeam = m.team.join(" • ");
        const fallback = getFallbackSVG(m.name, "#dc2626");

        const img = document.createElement("img");
        img.src = `https://play.pokemonshowdown.com/sprites/trainers/${m.sprite}.png`;
        img.alt = m.name;
        img.onerror = () => {
            img.onerror = null;
            img.src = fallback;
        };

        const info = document.createElement("div");
        info.innerHTML = `<h3 style="margin:6px 0 4px 0; color:var(--gold);">${m.name}</h3><small style="color:var(--text-muted); font-size:11px; line-height:1.4;">${previewTeam}</small>`;

        div.appendChild(img);
        div.appendChild(info);
        div.onclick = () => {
            isTowerMode = false;
            isBossRushMode = false;
            isFactoryMode = false;
            const wantDouble = selectedBattleFormat === "double" && playerTeam.length >= 2;
            if (selectedBattleFormat === "double" && playerTeam.length < 2) {
                alert("Você precisa de pelo menos 2 Pokémon na equipe para Batalhas Duplas! Iniciando em Single (1v1).");
            }
            startBattle(m, wantDouble);
        };
        oGrid.appendChild(div);
    });
}

// ============================================================================
// [7] MODO TORRE, BOSS RUSH, BATTLE FACTORY, CLIMAS, TERRENOS E HAZARDS
// ============================================================================
function ensureModeModalExists() {
    let modal = document.getElementById("mode-modal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "mode-modal";
        modal.innerHTML = `
            <div style="background:#1e293b; border:2px solid #38bdf8; border-radius:16px; max-width:440px; width:100%; padding:20px; box-shadow:0 20px 40px rgba(0,0,0,0.8); text-align:center; color:#f8fafc; margin:auto;">
                <h2 id="mode-modal-title" style="margin:0 0 8px 0; font-size:18px; color:#38bdf8;"></h2>
                <p id="mode-modal-desc" style="margin:0 0 16px 0; font-size:13px; color:#cbd5e1; line-height:1.4;"></p>
                <div id="mode-modal-body" style="display:flex; flex-direction:column; gap:8px; max-height:60vh; overflow-y:auto;"></div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.style.cssText = "display:none; position:fixed; top:0; left:0; right:0; bottom:0; width:100%; height:100%; background:rgba(15,23,42,0.92); backdrop-filter:blur(6px); z-index:99999; align-items:center; justify-content:center; padding:16px; box-sizing:border-box;";
    return {
        modal,
        title: document.getElementById("mode-modal-title"),
        desc: document.getElementById("mode-modal-desc"),
        body: document.getElementById("mode-modal-body")
    };
}

function showBattleResultOverlay(titleText, subtitleText, titleColor, primaryBtnText, primaryAction) {
    const { modal, title, desc, body } = ensureModeModalExists();
    if (!modal || !title || !desc || !body) return;

    title.innerText = titleText;
    title.style.color = titleColor;
    desc.innerText = subtitleText;
    body.innerHTML = "";

    const actionBtn = document.createElement("button");
    actionBtn.className = "btn btn-primary";
    actionBtn.style.cssText = "width:100%; padding:12px; font-size:14px; font-weight:800; margin-top:4px; cursor:pointer;";
    actionBtn.innerText = primaryBtnText;
    actionBtn.onclick = () => {
        modal.style.display = "none";
        primaryAction();
    };
    body.appendChild(actionBtn);

    modal.style.display = "flex";
}

function startTowerMode() {
    isTowerMode = true;
    isBossRushMode = false;
    isFactoryMode = false;
    towerFloor = 1;
    generateTowerOpponent();
}

function generateTowerOpponent() {
    const randomTrainer = TRAINERS[Math.floor(Math.random() * TRAINERS.length)];
    const trainerTitle = randomTrainer.charAt(0).toUpperCase() + randomTrainer.slice(1);
    const pool = [...POKEDEX].sort(() => Math.random() - 0.5);
    const teamSize = Math.min(6, 3 + Math.floor((towerFloor - 1) / 2));
    const selectedNames = pool.slice(0, teamSize).map((p) => p.name);

    const towerBoss = {
        name: `${trainerTitle} (Andar ${towerFloor})`,
        sprite: randomTrainer,
        team: selectedNames,
        giveItems: towerFloor >= 3
    };
    startBattle(towerBoss, false);
}

// --- BOSS RUSH ---
function startBossRushMode() {
    isTowerMode = false;
    isFactoryMode = false;
    isBossRushMode = true;
    bossRushIndex = 0;
    const firstBoss = MASTERS.find((m) => m.name === BOSS_RUSH_ORDER[0]) || MASTERS[0];
    startBattle(firstBoss, false);
}

function showBossRushBonusModal() {
    const { modal, title, desc, body } = ensureModeModalExists();
    if (!modal || !title || !desc || !body) return;

    const nextBossName = BOSS_RUSH_ORDER[bossRushIndex + 1];
    title.innerText = `🏆 VITÓRIA NO BOSS RUSH (${bossRushIndex + 1}/${BOSS_RUSH_ORDER.length})`;
    title.style.color = "#38bdf8";
    desc.innerText = `Próximo desafio: ${nextBossName}. Escolha 1 recompensa antes de prosseguir:`;
    body.innerHTML = "";

    const resetStats = () => {
        playerTeam.forEach((pk) => {
            const base = POKEDEX.find((x) => x.name === pk.name);
            if (base) {
                pk.atk = base.atk;
                pk.def = base.def;
                pk.spa = base.spa;
                pk.spd = base.spd;
                pk.spe = base.spe;
                pk.type = [...base.type];
            }
            pk.isTerastallized = false;
            pk.choiceLockedMove = null;
            pk.drowsy = 0;
            pk.taunt = 0;
            pk.encore = 0;
            pk.flinch = false;
            pk.leechSeeded = false;
            pk.paradoxBoost = null;
            pk.unburdenActive = false;
            pk.illusionDisguise = null;
            pk.helpingHandBoost = false;
            pk.ragePowderActive = false;
            pk.firstTurn = true;
        });
    };

    const advanceBossRush = () => {
        modal.style.display = "none";
        bossRushIndex++;
        const nextMaster = MASTERS.find((m) => m.name === BOSS_RUSH_ORDER[bossRushIndex]) || MASTERS[0];
        startBattle(nextMaster, false);
    };

    const healBtn = document.createElement("button");
    healBtn.className = "btn btn-primary";
    healBtn.style.width = "100%";
    healBtn.style.marginBottom = "8px";
    healBtn.innerText = "💖 Curar 40% do HP de todos os Pokémon ativos";
    healBtn.onclick = () => {
        resetStats();
        playerTeam.forEach((pk) => {
            if (pk.hp > 0) pk.hp = Math.min(pk.maxHp, pk.hp + Math.floor(pk.maxHp * 0.4));
        });
        advanceBossRush();
    };
    body.appendChild(healBtn);

    const statusBtn = document.createElement("button");
    statusBtn.className = "btn btn-primary";
    statusBtn.style.width = "100%";
    statusBtn.style.marginBottom = "8px";
    statusBtn.innerText = "✨ Curar todos os Status (Queimadura/Veneno/Sono/Paralisia/Gelo) + 25% HP";
    statusBtn.onclick = () => {
        resetStats();
        playerTeam.forEach((pk) => {
            pk.poison = false;
            pk.badlyPoisoned = false;
            pk.toxicCounter = 1;
            pk.burn = false;
            pk.paralyzed = false;
            pk.frozen = false;
            pk.sleep = 0;
            if (pk.hp > 0) pk.hp = Math.min(pk.maxHp, pk.hp + Math.floor(pk.maxHp * 0.25));
        });
        advanceBossRush();
    };
    body.appendChild(statusBtn);

    const fainted = playerTeam.filter((pk) => pk.hp <= 0);
    fainted.forEach((pk) => {
        const revBtn = document.createElement("button");
        revBtn.className = "btn btn-switch";
        revBtn.style.marginTop = "6px";
        revBtn.innerText = `⚡ Reviver ${pk.name} com 50% de HP`;
        revBtn.onclick = () => {
            resetStats();
            pk.hp = Math.floor(pk.maxHp * 0.5);
            pk._faintProcessed = false;
            pk.poison = false;
            pk.badlyPoisoned = false;
            pk.toxicCounter = 1;
            pk.burn = false;
            pk.paralyzed = false;
            pk.frozen = false;
            pk.sleep = 0;
            advanceBossRush();
        };
        body.appendChild(revBtn);
    });

    modal.style.display = "flex";
}

// --- BATTLE FACTORY ---
function startBattleFactoryMode() {
    isTowerMode = false;
    isBossRushMode = false;
    isFactoryMode = true;
    factoryRound = 1;

    const usableItems = ITEMS.filter((i) => i.id !== "none").map((i) => i.id);
    const pool = [...POKEDEX].sort(() => Math.random() - 0.5);
    playerTeam = pool.slice(0, 3).map((base) => {
        const item = usableItems[Math.floor(Math.random() * usableItems.length)];
        return createBattlePokemon(base, item);
    });
    pIdx = 0;
    generateFactoryOpponent();
}

function generateFactoryOpponent() {
    const randomTrainer = TRAINERS[Math.floor(Math.random() * TRAINERS.length)];
    const trainerTitle = randomTrainer.charAt(0).toUpperCase() + randomTrainer.slice(1);
    const pool = [...POKEDEX].sort(() => Math.random() - 0.5);
    const teamSize = Math.min(6, 3 + Math.floor((factoryRound - 1) / 2));
    const selectedNames = pool.slice(0, teamSize).map((p) => p.name);

    const factoryBoss = {
        name: `${trainerTitle} (Fábrica #${factoryRound})`,
        sprite: randomTrainer,
        team: selectedNames,
        giveItems: true
    };
    startBattle(factoryBoss, false);
}

function showFactoryDraftModal() {
    const { modal, title, desc, body } = ensureModeModalExists();
    if (!modal || !title || !desc || !body) return;

    pendingFactoryDraftPoke = null;
    title.innerText = `🔄 BATTLE FACTORY — DRAFT (RODADA ${factoryRound})`;
    title.style.color = "#22d3ee";
    desc.innerText = "Sua equipe foi restaurada! Escolha 1 Pokémon derrotado do oponente para recrutar:";
    body.innerHTML = "";

    const restorePlayerTeam = () => {
        playerTeam.forEach((pk) => {
            const base = POKEDEX.find((x) => x.name === pk.name);
            if (base) {
                pk.atk = base.atk;
                pk.def = base.def;
                pk.spa = base.spa;
                pk.spd = base.spd;
                pk.spe = base.spe;
                pk.type = [...base.type];
            }
            pk.isTerastallized = false;
            pk.choiceLockedMove = null;
            pk.hp = pk.maxHp;
            pk.poison = false;
            pk.badlyPoisoned = false;
            pk.toxicCounter = 1;
            pk.burn = false;
            pk.paralyzed = false;
            pk.frozen = false;
            pk.sleep = 0;
            pk.drowsy = 0;
            pk.taunt = 0;
            pk.encore = 0;
            pk.flinch = false;
            pk.leechSeeded = false;
            pk.paradoxBoost = null;
            pk.unburdenActive = false;
            pk.illusionDisguise = null;
            pk.helpingHandBoost = false;
            pk.ragePowderActive = false;
            pk.firstTurn = true;
            pk._faintProcessed = false;
        });
    };

    const nextFactoryRound = () => {
        modal.style.display = "none";
        factoryRound++;
        generateFactoryOpponent();
    };

    enemyTeam.forEach((epk) => {
        const base = POKEDEX.find((x) => x.name === epk.name) || POKEDEX[0];
        const itemObj = ITEMS.find((i) => i.id === epk.item);
        const itemLabel = itemObj ? itemObj.name : "Sem Item";

        const btn = document.createElement("button");
        btn.className = "btn btn-move";
        btn.style.width = "100%";
        btn.style.marginBottom = "8px";
        btn.innerHTML = `<span>➕ Recrutar ${epk.name} (${itemLabel})</span><small style="color:#94a3b8;">${epk.type.join("/")} • Hab: ${epk.ability}</small>`;
        btn.onclick = () => {
            const recruited = createBattlePokemon(base, epk.item);
            if (playerTeam.length < 6) {
                playerTeam.push(recruited);
                restorePlayerTeam();
                nextFactoryRound();
            } else {
                pendingFactoryDraftPoke = recruited;
                renderFactoryReplaceStep(body, desc, restorePlayerTeam, nextFactoryRound);
            }
        };
        body.appendChild(btn);
    });

    const skipBtn = document.createElement("button");
    skipBtn.className = "btn btn-switch";
    skipBtn.style.width = "100%";
    skipBtn.innerText = "⏭️ Manter equipe atual e avançar";
    skipBtn.onclick = () => {
        restorePlayerTeam();
        nextFactoryRound();
    };
    body.appendChild(skipBtn);

    modal.style.display = "flex";
}

function renderFactoryReplaceStep(body, desc, restorePlayerTeam, nextFactoryRound) {
    desc.innerText = `Sua equipe já tem 6 Pokémon! Escolha qual Pokémon substituir por ${pendingFactoryDraftPoke.name}:`;
    body.innerHTML = "";

    playerTeam.forEach((ppk, idx) => {
        const btn = document.createElement("button");
        btn.className = "btn btn-move";
        btn.style.width = "100%";
        btn.style.marginBottom = "8px";
        btn.innerHTML = `<span>🔁 Substituir ${ppk.name}</span><small style="color:#94a3b8;">${ppk.type.join("/")} • Item: ${ppk.item}</small>`;
        btn.onclick = () => {
            playerTeam[idx] = pendingFactoryDraftPoke;
            pendingFactoryDraftPoke = null;
            restorePlayerTeam();
            nextFactoryRound();
        };
        body.appendChild(btn);
    });
}

function updateTowerHUD() {
    const battleScreen = document.getElementById("battle-screen");
    if (!battleScreen) return;
    let hud = document.getElementById("tower-hud-banner");

    const showBanner = (isTowerMode || isBossRushMode || isFactoryMode || isDoubleBattle) && enemyMaster;
    if (showBanner) {
        if (!hud) {
            hud = document.createElement("div");
            hud.id = "tower-hud-banner";
            hud.className = "tower-hud";
            battleScreen.prepend(hud);
        }
        if (isTowerMode) {
            hud.innerText = `TORRE DE BATALHA • ANDAR ${towerFloor} • DESAFIANTE: ${enemyMaster.name.toUpperCase()}`;
        } else if (isBossRushMode) {
            hud.innerText = `BOSS RUSH • BATALHA ${bossRushIndex + 1}/${BOSS_RUSH_ORDER.length} • CAMPEÃO: ${enemyMaster.name.toUpperCase()}`;
        } else if (isFactoryMode) {
            hud.innerText = `BATTLE FACTORY • RODADA ${factoryRound} • EQUIPE: ${playerTeam.length}/6 • OPONENTE: ${enemyMaster.name.toUpperCase()}`;
        } else if (isDoubleBattle) {
            hud.innerText = `👥 BATALHA EM DUPLAS (2v2) • DESAFIANTE: ${enemyMaster.name.toUpperCase()}`;
        }
    } else if (hud) {
        hud.remove();
    }
}

function isGrounded(pk) {
    if (!pk) return false;
    if (pk.type.includes("Flying")) return false;
    if (pk.ability === "Levitate") return false;
    return true;
}

function updateFieldConditionsVisuals() {
    const viewport = document.querySelector(".battle-viewport");
    if (!viewport) return;

    viewport.classList.remove(
        "weather-sandstorm", "weather-rain", "weather-sun",
        "terrain-electric", "terrain-grassy", "terrain-psychic",
        "trick-room-active"
    );

    let overlay = document.getElementById("weather-overlay-fx");
    let hudContainer = document.getElementById("field-conditions-hud");
    if (!hudContainer) {
        hudContainer = document.createElement("div");
        hudContainer.id = "field-conditions-hud";
        hudContainer.className = "field-conditions-hud";
        viewport.appendChild(hudContainer);
    }
    hudContainer.innerHTML = "";

    if (weather.name !== "none") {
        if (!overlay) {
            overlay = document.createElement("div");
            overlay.id = "weather-overlay-fx";
            overlay.className = "weather-overlay";
            viewport.appendChild(overlay);
        }
        const weatherLabels = {
            Sandstorm: { cls: "weather-sandstorm", text: `🏜️ AREIA (${weather.turns}T)` },
            Rain: { cls: "weather-rain", text: `🌧️ CHUVA (${weather.turns}T)` },
            Sun: { cls: "weather-sun", text: `☀️ SOL FORTE (${weather.turns}T)` }
        };
        const wInfo = weatherLabels[weather.name];
        if (wInfo) {
            viewport.classList.add(wInfo.cls);
            const wBadge = document.createElement("span");
            wBadge.className = `condition-badge ${wInfo.cls}-badge`;
            wBadge.innerText = wInfo.text;
            hudContainer.appendChild(wBadge);
        }
    } else if (overlay) {
        overlay.remove();
    }

    if (terrain.name !== "none") {
        const terrainLabels = {
            Electric: { cls: "terrain-electric", text: `⚡ CAMPO ELÉTRICO (${terrain.turns}T)` },
            Grassy: { cls: "terrain-grassy", text: `🌿 CAMPO DE GRAMA (${terrain.turns}T)` },
            Psychic: { cls: "terrain-psychic", text: `🔮 CAMPO PSÍQUICO (${terrain.turns}T)` }
        };
        const tInfo = terrainLabels[terrain.name];
        if (tInfo) {
            viewport.classList.add(tInfo.cls);
            const tBadge = document.createElement("span");
            tBadge.className = `condition-badge ${tInfo.cls}-badge`;
            tBadge.innerText = tInfo.text;
            hudContainer.appendChild(tBadge);
        }
    }

    if (trickRoomTurns > 0) {
        viewport.classList.add("trick-room-active");
        const trBadge = document.createElement("span");
        trBadge.className = "condition-badge trick-room-badge";
        trBadge.innerText = `🌀 TRICK ROOM (${trickRoomTurns}T)`;
        hudContainer.appendChild(trBadge);
    }

    if (playerTailwindTurns > 0) {
        const pTwBadge = document.createElement("span");
        pTwBadge.className = "condition-badge terrain-electric-badge";
        pTwBadge.innerText = `🍃 SEU TAILWIND (${playerTailwindTurns}T)`;
        hudContainer.appendChild(pTwBadge);
    }

    if (enemyTailwindTurns > 0) {
        const eTwBadge = document.createElement("span");
        eTwBadge.className = "condition-badge weather-rain-badge";
        eTwBadge.innerText = `🍃 TAILWIND INIMIGO (${enemyTailwindTurns}T)`;
        hudContainer.appendChild(eTwBadge);
    }

    renderHazardsBadges(hudContainer, "Seu Campo", playerHazards);
    renderHazardsBadges(hudContainer, "Campo Inimigo", enemyHazards);
}

function renderHazardsBadges(container, label, hazards) {
    const list = [];
    if (hazards.stealthRock) list.push("🪨 Stealth Rock");
    if (hazards.spikes > 0) list.push(`📌 Spikes x${hazards.spikes}`);
    if (hazards.toxicSpikes > 0) list.push(`☠️ Toxic Spikes x${hazards.toxicSpikes}`);

    if (list.length > 0) {
        const badge = document.createElement("span");
        badge.className = "condition-badge hazard-badge";
        badge.innerText = `${label}: ${list.join(" • ")}`;
        container.appendChild(badge);
    }
}

function getStatBadgesHTML(p) {
    const base = POKEDEX.find((x) => x.name === p.name);
    if (!base) return "";

    const stats = [
        { label: "ATK", cur: p.atk, orig: base.atk },
        { label: "DEF", cur: p.def, orig: base.def },
        { label: "SPA", cur: p.spa, orig: base.spa },
        { label: "SPD", cur: p.spd, orig: base.spd },
        { label: "SPE", cur: getEffectiveSpeed(p), orig: base.spe }
    ];

    let badges = "";
    stats.forEach((s) => {
        const ratio = s.cur / s.orig;
        if (ratio > 1.05) {
            badges += `<span class="stat-badge stat-buff">${s.label} x${ratio.toFixed(1)}</span>`;
        } else if (ratio < 0.95) {
            badges += `<span class="stat-badge stat-nerf">${s.label} x${ratio.toFixed(2)}</span>`;
        }
    });

    if (p.leechSeeded) {
        badges += `<span class="stat-badge stat-seed">LEECH SEED</span>`;
    }

    return badges ? `<div class="stat-badges">${badges}</div>` : "";
}

function getTeamPokeballsHTML(team) {
    let balls = "";
    for (let i = 0; i < 6; i++) {
        const pk = team[i];
        if (!pk) {
            balls += `<span title="Vazio" style="display:inline-block; width:8px; height:8px; border-radius:50%; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.15);"></span>`;
        } else if (pk.hp <= 0) {
            balls += `<span title="${pk.name} (Desmaiado)" style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#334155; border:1px solid #475569; opacity:0.45;"></span>`;
        } else if (pk.poison || pk.burn || pk.paralyzed || pk.frozen || pk.sleep > 0) {
            balls += `<span title="${pk.name} (Com Status)" style="display:inline-block; width:8px; height:8px; border-radius:50%; background:linear-gradient(180deg, #f59e0b 50%, #fef3c7 50%); border:1px solid #fbbf24;"></span>`;
        } else {
            balls += `<span title="${pk.name} (${Math.ceil(pk.hp)} HP)" style="display:inline-block; width:8px; height:8px; border-radius:50%; background:linear-gradient(180deg, #ef4444 50%, #f8fafc 50%); border:1px solid rgba(255,255,255,0.7);"></span>`;
        }
    }
    return `<div style="display:flex; align-items:center; gap:4px; margin-top:4px;">${balls}</div>`;
}

function getActiveEnemyIndices() {
    const arr = [];
    if (enemyTeam[eIdx] && enemyTeam[eIdx].hp > 0) arr.push(eIdx);
    if (isDoubleBattle && eIdx2 !== -1 && eIdx2 !== eIdx && enemyTeam[eIdx2] && enemyTeam[eIdx2].hp > 0) arr.push(eIdx2);
    return arr;
}

function getActivePlayerIndices() {
    const arr = [];
    if (playerTeam[pIdx] && playerTeam[pIdx].hp > 0) arr.push(pIdx);
    if (isDoubleBattle && pIdx2 !== -1 && pIdx2 !== pIdx && playerTeam[pIdx2] && playerTeam[pIdx2].hp > 0) arr.push(pIdx2);
    return arr;
}

function getFirstAliveEnemy() {
    const indices = getActiveEnemyIndices();
    return indices.length > 0 ? enemyTeam[indices[0]] : enemyTeam[eIdx];
}

function getFirstAlivePlayer() {
    const indices = getActivePlayerIndices();
    return indices.length > 0 ? playerTeam[indices[0]] : playerTeam[pIdx];
}

// ============================================================================
// [7.5] MECÂNICA DE TERALIZAÇÃO (TERASTALLIZE)
// ============================================================================
function toggleTerastallize() {
    if (playerTeraUsed) return;
    teraArmed = !teraArmed;
    updateTeraButtonUI();
}

function updateTeraButtonUI() {
    const btn = document.getElementById("tera-btn");
    if (!btn) return;
    const currentPk = getCurrentCommandingPlayer();
    if (!currentPk) return;

    if (playerTeraUsed) {
        btn.disabled = true;
        btn.classList.remove("armed");
        btn.innerText = "💎 TERA USADO";
    } else {
        btn.disabled = false;
        btn.classList.toggle("armed", teraArmed);
        btn.innerText = teraArmed
            ? `💎 ATIVO (${currentPk.teraType.toUpperCase()})`
            : `💎 TERA: ${currentPk.teraType.toUpperCase()}`;
    }
}

function activateTerastallize(pk, isP) {
    if (!pk || pk.hp <= 0 || pk.isTerastallized) return;
    if (isP && playerTeraUsed) return;
    if (!isP && enemyTeraUsed) return;

    pk.isTerastallized = true;
    pk.type = [pk.teraType];
    if (isP) {
        playerTeraUsed = true;
        teraArmed = false;
    } else {
        enemyTeraUsed = true;
    }
    writeLog(`✨ ${pk.name} Teralizou e assumiu o Tera Type ${pk.teraType.toUpperCase()}!`);
    updateField();
    updateTeraButtonUI();
}

function startBattle(m, doubleMode = false) {
    enemyMaster = m;
    isDoubleBattle = Boolean(doubleMode && !isTowerMode && !isBossRushMode && !isFactoryMode);
    eIdx = 0;
    eIdx2 = -1;
    pIdx2 = -1;
    forceSwitch = false;
    forceSwitchSlot = 0;
    forceSwitchNeedsEnemyTurn = false;
    isTurnProcessing = false;
    batonPassMods = null;
    weather = { name: "none", turns: 0 };
    terrain = { name: "none", turns: 0 };
    trickRoomTurns = 0;
    playerTailwindTurns = 0;
    enemyTailwindTurns = 0;
    playerHazards = { stealthRock: false, spikes: 0, toxicSpikes: 0 };
    enemyHazards = { stealthRock: false, spikes: 0, toxicSpikes: 0 };

    playerTeraUsed = false;
    enemyTeraUsed = false;
    teraArmed = false;
    doubleActiveSlot = 0;
    doubleSelectedTarget = 0;
    pendingDoubleActions = [];
    pendingDoubleQueue = [];
    doubleActionWasPivot = false;

    const modal = document.getElementById("mode-modal");
    if (modal) modal.style.display = "none";

    // Reseta estados transitórios de batalha no início de cada combate
    playerTeam.forEach((pk) => {
        pk._faintProcessed = false;
        pk.choiceLockedMove = null;
        if (pk.isTerastallized && pk.originalTypes) {
            pk.isTerastallized = false;
            pk.type = [...pk.originalTypes];
        }
    });

    // Proteção para o Modo Torre caso toda a equipe tenha desmaiado por recuo/clima na vitória anterior
    if (isTowerMode && !playerTeam.some((pk) => pk.hp > 0) && playerTeam.length > 0) {
        playerTeam[0].hp = Math.max(1, Math.floor(playerTeam[0].maxHp * 0.5));
    }

    BgMusic.setMode("battle");

    const alivePlayerIndices = [];
    playerTeam.forEach((pk, idx) => {
        if (pk.hp > 0) alivePlayerIndices.push(idx);
    });
    if (alivePlayerIndices.length > 0) pIdx = alivePlayerIndices[0];
    if (isDoubleBattle && alivePlayerIndices.length > 1) {
        pIdx2 = alivePlayerIndices[1];
    }

    const usableItems = ITEMS.filter((i) => i.id !== "none").map((i) => i.id);
    enemyTeam = m.team.map((name) => {
        const b = POKEDEX.find((p) => p.name === name) || POKEDEX[0];
        const randomItem = m.giveItems ? usableItems[Math.floor(Math.random() * usableItems.length)] : "none";
        const randomTera = ALL_TYPES[Math.floor(Math.random() * ALL_TYPES.length)];
        return createBattlePokemon(b, randomItem, randomTera);
    });

    if (isDoubleBattle && enemyTeam.length > 1) {
        eIdx2 = 1;
    }

    const oppScreen = document.getElementById("opponent-screen");
    const battleScreen = document.getElementById("battle-screen");
    const logEl = document.getElementById("log");
    const banner = document.getElementById("end-banner");
    if (oppScreen) oppScreen.classList.remove("active-screen");
    if (battleScreen) battleScreen.classList.add("active-screen");
    if (logEl) logEl.innerHTML = "";
    if (banner) banner.style.display = "none";

    updateTowerHUD();
    updateField();

    const pActives = getActivePlayerIndices();
    const eActives = getActiveEnemyIndices();
    pActives.forEach((idx) => {
        const oppRef = getFirstAliveEnemy();
        if (oppRef) checkEntryAbilities(playerTeam[idx], oppRef, true, idx === pIdx2 ? 1 : 0);
    });
    eActives.forEach((idx) => {
        const oppRef = getFirstAlivePlayer();
        if (oppRef) checkEntryAbilities(enemyTeam[idx], oppRef, false, idx === eIdx2 ? 1 : 0);
    });

    updateField();
    if (isDoubleBattle) {
        startDoubleCommandCycle();
    } else {
        renderMoves();
    }
    writeLog(`A batalha ${isDoubleBattle ? "em Duplas (2v2) " : ""}contra ${m.name} começou!`);
}

function checkParadoxAbilities(pk) {
    if (!pk || pk.hp <= 0 || pk.paradoxBoost) return;
    const activeBySun = pk.ability === "Protosynthesis" && weather.name === "Sun";
    const activeByElectric = pk.ability === "Quark Drive" && terrain.name === "Electric";

    if (activeBySun || activeByElectric) {
        const stats = [
            { key: "atk", label: "Ataque", val: pk.atk },
            { key: "def", label: "Defesa", val: pk.def },
            { key: "spa", label: "Ataque Especial", val: pk.spa },
            { key: "spd", label: "Defesa Especial", val: pk.spd },
            { key: "spe", label: "Velocidade", val: pk.spe }
        ];
        stats.sort((a, b) => b.val - a.val);
        const highest = stats[0];
        const mult = highest.key === "spe" ? 1.5 : 1.3;
        pk[highest.key] = Math.floor(pk[highest.key] * mult);
        pk.paradoxBoost = highest.key;
        writeLog(`A habilidade ${pk.ability} de ${pk.name} ativou! Seu ${highest.label} aumentou!`);
    }
}

function applyEntryHazards(entering, isP) {
    if (!entering || entering.hp <= 0) return;
    const hazards = isP ? playerHazards : enemyHazards;
    const hasBoots = entering.item === "heavy-duty-boots";

    if (hazards.toxicSpikes > 0 && entering.type.includes("Poison") && isGrounded(entering)) {
        hazards.toxicSpikes = 0;
        writeLog(`${entering.name} absorveu os Toxic Spikes do campo!`);
    }

    if (hasBoots) {
        if (hazards.stealthRock || hazards.spikes > 0 || hazards.toxicSpikes > 0) {
            writeLog(`${entering.name} ignorou as armadilhas com suas Heavy-Duty Boots!`);
        }
        return;
    }

    if (hazards.stealthRock) {
        let rockMult = 1;
        entering.type.forEach((t) => {
            if (TYPE_CHART.Rock && TYPE_CHART.Rock[t] !== undefined) {
                rockMult *= TYPE_CHART.Rock[t];
            }
        });
        const srDamage = Math.max(1, Math.floor((entering.maxHp / 8) * rockMult));
        entering.hp = Math.max(0, entering.hp - srDamage);
        writeLog(`Pedras pontiagudas feriram ${entering.name} com Stealth Rock (-${srDamage} HP)!`);
    }

    if (hazards.spikes > 0 && isGrounded(entering) && entering.hp > 0) {
        const divisors = [0, 8, 6, 4];
        const spikesDamage = Math.max(1, Math.floor(entering.maxHp / divisors[hazards.spikes]));
        entering.hp = Math.max(0, entering.hp - spikesDamage);
        writeLog(`${entering.name} foi ferido pelos Spikes (-${spikesDamage} HP)!`);
    }

    if (hazards.toxicSpikes > 0 && isGrounded(entering) && entering.hp > 0) {
        if (!entering.type.includes("Poison") && !entering.type.includes("Steel") && !entering.poison && !entering.burn && !entering.paralyzed && !entering.frozen && entering.sleep === 0) {
            entering.poison = true;
            if (hazards.toxicSpikes >= 2) {
                entering.badlyPoisoned = true;
                entering.toxicCounter = 1;
                writeLog(`${entering.name} foi gravemente envenenado pelos Toxic Spikes!`);
            } else {
                writeLog(`${entering.name} foi envenenado pelos Toxic Spikes!`);
            }
        }
    }
}

function checkEntryAbilities(entering, opp, isP = true, slot = 0) {
    if (!entering || !opp) return;

    if (entering.ability === "Illusion") {
        const team = isP ? playerTeam : enemyTeam;
        const aliveOthers = team.filter((pk) => pk !== entering && pk.hp > 0);
        if (aliveOthers.length > 0) {
            const targetDisguise = aliveOthers[aliveOthers.length - 1];
            entering.illusionDisguise = {
                name: targetDisguise.name,
                sprite: targetDisguise.sprite
            };
        } else {
            entering.illusionDisguise = null;
        }
    }

    applyEntryHazards(entering, isP);
    if (entering.hp <= 0) {
        updateField();
        handleFaint(isP, slot);
        return;
    }

    if (entering.ability === "Sand Stream") {
        weather = { name: "Sandstorm", turns: 5 };
        writeLog(`${entering.name} invocou uma Tempestade de Areia por 5 turnos com Sand Stream!`);
    } else if (entering.ability === "Drizzle") {
        weather = { name: "Rain", turns: 5 };
        writeLog(`${entering.name} invocou uma Chuva torrencial por 5 turnos com Drizzle!`);
    } else if (entering.ability === "Drought") {
        weather = { name: "Sun", turns: 5 };
        writeLog(`${entering.name} intensificou os raios solares por 5 turnos com Drought!`);
    }

    if (entering.ability === "Electric Surge") {
        terrain = { name: "Electric", turns: 5 };
        writeLog(`${entering.name} eletrificou o campo de batalha com Electric Surge!`);
    } else if (entering.ability === "Grassy Surge") {
        terrain = { name: "Grassy", turns: 5 };
        writeLog(`${entering.name} cobriu a arena com grama exuberante com Grassy Surge!`);
    } else if (entering.ability === "Psychic Surge") {
        terrain = { name: "Psychic", turns: 5 };
        writeLog(`${entering.name} envolveu o campo em energia psíquica com Psychic Surge!`);
    }

    if (entering.ability === "Intimidate") {
        const targets = isP
            ? getActiveEnemyIndices().map((i) => enemyTeam[i])
            : getActivePlayerIndices().map((i) => playerTeam[i]);
        targets.forEach((target) => {
            if (target && target.hp > 0) {
                if (target.ability === "Mirror Armor") {
                    entering.atk *= 0.67;
                    writeLog(`O Mirror Armor de ${target.name} refletiu o Intimidate de ${entering.name}! O Ataque de ${entering.name} caiu!`);
                } else {
                    target.atk *= 0.67;
                    writeLog(`${entering.name} usou Intimidate! O Ataque de ${target.name} caiu!`);
                }
            }
        });
    }
    if (entering.ability === "Dauntless Shield" && !entering.shieldActivated) {
        entering.def *= 1.5;
        entering.shieldActivated = true;
        writeLog(`O Dauntless Shield aumentou a Defesa de ${entering.name}!`);
    }
    if (entering.ability === "Download" && opp.hp > 0) {
        if (opp.def < opp.spd) {
            entering.atk *= 1.5;
            writeLog(`O Download de ${entering.name} analisou o alvo e aumentou seu Ataque!`);
        } else {
            entering.spa *= 1.5;
            writeLog(`O Download de ${entering.name} analisou o alvo e aumentou seu Ataque Especial!`);
        }
    }

    checkParadoxAbilities(entering);
    checkParadoxAbilities(opp);
    updateFieldConditionsVisuals();
}

function renderSingleSprite(pk, imgId, slotId, isBack) {
    const slotEl = document.getElementById(slotId);
    const imgEl = /** @type {HTMLImageElement | null} */ (document.getElementById(imgId));
    if (!slotEl || !imgEl) return;

    if (!pk || pk.hp <= 0) {
        slotEl.style.display = "none";
        return;
    }
    slotEl.style.display = "flex";

    const spriteName = pk.illusionDisguise ? pk.illusionDisguise.sprite : pk.sprite;
    const displayName = pk.illusionDisguise ? pk.illusionDisguise.name : pk.name;
    const fallback = getFallbackSVG(displayName, TYPE_COLORS[pk.type[0]] || "#3b82f6");

    imgEl.classList.toggle("terastallized", Boolean(pk.isTerastallized));

    let crownEl = slotEl.querySelector(".tera-crown-tag");
    if (pk.isTerastallized) {
        if (!crownEl) {
            crownEl = document.createElement("div");
            crownEl.className = "tera-crown-tag";
            slotEl.prepend(crownEl);
        }
        crownEl.style.background = TYPE_COLORS[pk.teraType] || "#a855f7";
        crownEl.textContent = `💎 ${pk.teraType.toUpperCase()}`;
    } else if (crownEl) {
        crownEl.remove();
    }

    const folderAni = isBack ? "gen5ani-back" : "gen5ani";
    const folderStatic = isBack ? "gen5-back" : "gen5";

    imgEl.src = `https://play.pokemonshowdown.com/sprites/${folderAni}/${spriteName}.gif`;
    imgEl.onerror = () => {
        imgEl.onerror = () => {
            imgEl.onerror = null;
            imgEl.src = fallback;
        };
        imgEl.src = `https://play.pokemonshowdown.com/sprites/${folderStatic}/${spriteName}.png`;
    };
}

function updateField() {
    const viewport = document.querySelector(".battle-viewport");
    if (viewport) viewport.classList.toggle("double-mode", isDoubleBattle);

    const p1 = playerTeam[pIdx];
    const p2 = isDoubleBattle && pIdx2 !== -1 && pIdx2 !== pIdx ? playerTeam[pIdx2] : null;
    const e1 = enemyTeam[eIdx];
    const e2 = isDoubleBattle && eIdx2 !== -1 && eIdx2 !== eIdx ? enemyTeam[eIdx2] : null;

    renderSingleSprite(p1, "player-poke-img", "player-slot-0", true);
    renderSingleSprite(p2, "player-poke-img-2", "player-slot-1", true);
    renderSingleSprite(e1, "enemy-poke-img", "enemy-slot-0", false);
    renderSingleSprite(e2, "enemy-poke-img-2", "enemy-slot-1", false);

    const pAnchor = document.getElementById("player-ui-anchor");
    const eAnchor = document.getElementById("enemy-ui-anchor");

    if (pAnchor) {
        pAnchor.style.display = "";
        pAnchor.style.flexDirection = "";
        pAnchor.style.gap = "";
        let pHtml = "";
        if (p1 && p1.hp > 0) pHtml += renderStatus(p1, true, 0);
        if (p2 && p2.hp > 0) pHtml += renderStatus(p2, true, 1);
        pAnchor.innerHTML = pHtml;
    }

    if (eAnchor) {
        eAnchor.style.display = "";
        eAnchor.style.flexDirection = "";
        eAnchor.style.gap = "";
        let eHtml = "";
        if (e1 && e1.hp > 0) eHtml += renderStatus(e1, false, 0);
        if (e2 && e2.hp > 0) eHtml += renderStatus(e2, false, 1);
        eAnchor.innerHTML = eHtml;
    }

    updateFieldConditionsVisuals();
}

function renderStatus(p, isP, slot = 0) {
    const perc = Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100));
    const color = perc < 20 ? "#ef4444" : (perc < 50 ? "#f59e0b" : "#10b981");
    const avatarImg = isP ? chosenTrainer : (enemyMaster ? enemyMaster.sprite : "red");
    const fallbackAvatar = getFallbackSVG(avatarImg, isP ? "#2563eb" : "#dc2626");

    const displayName = p.illusionDisguise ? p.illusionDisguise.name : p.name;
    const teraTag = p.isTerastallized
        ? `<span style="background:${TYPE_COLORS[p.teraType] || "#a855f7"}; color:#fff; padding:1px 5px; border-radius:4px; font-size:9px; font-weight:900;">💎${p.teraType.toUpperCase()}</span>`
        : "";
    const sleepTag = p.sleep && p.sleep > 0 ? `<span style="color:#a855f7; font-weight:bold;">(SLP)</span>` : "";
    const poisonTag = p.poison ? `<span style="color:#d946ef; font-weight:bold;">(${p.badlyPoisoned ? "TOX" : "PSN"})</span>` : "";
    const burnTag = p.burn ? `<span style="color:#f97316; font-weight:bold;">(BRN)</span>` : "";
    const parTag = p.paralyzed ? `<span style="color:#facc15; font-weight:bold;">(PAR)</span>` : "";
    const frzTag = p.frozen ? `<span style="color:#38bdf8; font-weight:bold;">(FRZ)</span>` : "";
    const drowsyTag = p.drowsy > 0 ? `<span style="color:#94a3b8; font-weight:bold;">(SONO)</span>` : "";
    const tauntTag = p.taunt > 0 ? `<span style="color:#f43f5e; font-weight:bold;">(TAUNT)</span>` : "";
    const encoreTag = p.encore > 0 ? `<span style="color:#38bdf8; font-weight:bold;">(ENCORE)</span>` : "";
    const statBadges = getStatBadgesHTML(p);
    const teamBallsHTML = slot === 0 ? getTeamPokeballsHTML(isP ? playerTeam : enemyTeam) : "";

    const posClass = isP
        ? (slot === 1 ? "status-player-2" : "status-player")
        : (slot === 1 ? "status-enemy-2" : "status-enemy");
    const doubleClass = isDoubleBattle ? "double-status" : "";
    const isCommandingNow = isDoubleBattle && isP && doubleActiveSlot === slot && !forceSwitch;
    const activeTurnClass = isCommandingNow ? "active-turn-box" : "";

    return `<div class="status-box ${posClass} ${doubleClass} ${activeTurnClass}"><img src="https://play.pokemonshowdown.com/sprites/trainers/${avatarImg}.png" onerror="this.onerror=null; this.src='${fallbackAvatar}';" class="status-avatar"><div style="flex-grow:1;"><div style="display:flex; justify-content:space-between; align-items:center;"><b style="font-size:12px; letter-spacing:0.4px;">${displayName.toUpperCase()} ${teraTag} ${sleepTag} ${poisonTag} ${burnTag} ${parTag} ${frzTag} ${drowsyTag} ${tauntTag} ${encoreTag}</b><span style="font-size:10px; color:#94a3b8; font-weight:700;">Lv50</span></div><div class="hp-bar-bg"><div class="hp-bar" style="width:${perc}%; background:${color}"></div></div><div style="display:flex; justify-content:space-between; align-items:flex-end;"><span class="speed-tag">SPE: ${Math.floor(getEffectiveSpeed(p))} <span class="ability-tag">HAB: ${p.ability}</span></span><span style="font-size:11px; font-family:'JetBrains Mono', monospace; font-weight:700;">${Math.ceil(p.hp)}/${p.maxHp}</span></div>${teamBallsHTML}${statBadges}</div></div>`;
}

// ============================================================================
// [8] MENU DE GOLPES, ALVOS EM DUPLAS E TROCA DE POKÉMON
// ============================================================================
function getCurrentCommandingPlayer() {
    if (!isDoubleBattle) return playerTeam[pIdx];
    const slotIdx = doubleActiveSlot === 1 ? pIdx2 : pIdx;
    return (slotIdx !== -1 && playerTeam[slotIdx] && playerTeam[slotIdx].hp > 0)
        ? playerTeam[slotIdx]
        : playerTeam[pIdx];
}

function startDoubleCommandCycle() {
    pendingDoubleActions = [];
    pendingDoubleQueue = [];
    doubleActionWasPivot = false;
    teraArmed = false;

    if (playerTeam[pIdx] && playerTeam[pIdx].hp > 0) {
        doubleActiveSlot = 0;
    } else if (pIdx2 !== -1 && playerTeam[pIdx2] && playerTeam[pIdx2].hp > 0) {
        doubleActiveSlot = 1;
    }

    const activeEnemies = getActiveEnemyIndices();
    if (activeEnemies.length > 0) {
        doubleSelectedTarget = activeEnemies[0] === eIdx2 ? 1 : 0;
    }
    updateField();
    renderMoves();
}

function renderDoubleTargetSelector() {
    const bar = document.getElementById("double-target-bar");
    if (!bar) return;

    if (!isDoubleBattle) {
        bar.style.display = "none";
        return;
    }

    const activeEnemies = getActiveEnemyIndices();
    if (activeEnemies.length === 0) {
        bar.style.display = "none";
        return;
    }

    const currentTargetTeamIdx = doubleSelectedTarget === 1 ? eIdx2 : eIdx;
    if (!activeEnemies.includes(currentTargetTeamIdx)) {
        doubleSelectedTarget = activeEnemies[0] === eIdx2 ? 1 : 0;
    }

    bar.style.display = "flex";
    let buttonsHtml = "";
    activeEnemies.forEach((teamIdx) => {
        const slotNum = teamIdx === eIdx2 ? 1 : 0;
        const epk = enemyTeam[teamIdx];
        const eName = epk.illusionDisguise ? epk.illusionDisguise.name : epk.name;
        const isSel = doubleSelectedTarget === slotNum;
        buttonsHtml += `<button class="btn-target ${isSel ? "selected" : ""}" onclick="selectDoubleTarget(${slotNum})">🎯 ${eName}</button>`;
    });

    bar.innerHTML = `<span>ALVO INDIVIDUAL:</span><div class="target-btn-group">${buttonsHtml}</div>`;
}

function selectDoubleTarget(targetSlot) {
    doubleSelectedTarget = targetSlot;
    renderDoubleTargetSelector();
}

function renderMoves() {
    const p = getCurrentCommandingPlayer();
    const ctrl = document.getElementById("move-controls");
    const movePanel = document.getElementById("move-panel");
    const switchPanel = document.getElementById("switch-panel");
    const titleEl = document.getElementById("move-panel-title");
    if (!p || !ctrl) return;

    if (titleEl) {
        titleEl.innerText = isDoubleBattle
            ? `COMANDO: ${p.name.toUpperCase()} (SLOT ${doubleActiveSlot + 1})`
            : "SELECIONE UM GOLPE";
    }

    updateTeraButtonUI();
    renderDoubleTargetSelector();

    const isChoiceLocked = CHOICE_ITEMS.includes(p.item) && p.choiceLockedMove && p.moves.some((x) => x.n === p.choiceLockedMove);

    ctrl.innerHTML = "";
    p.moves.forEach((m) => {
        const btn = document.createElement("button");
        btn.className = `btn btn-move ${m.c}`;
        let spreadLabel = "";
        if (isDoubleBattle && m.c !== "status") {
            if (ALL_FIELD_MOVES.includes(m.n)) spreadLabel = " • TODOS NA ARENA";
            else if (FOE_SPREAD_MOVES.includes(m.n)) spreadLabel = " • 2 OPONENTES";
        }
        btn.innerHTML = `<span>${m.n}</span><small style="color:${TYPE_COLORS[m.t] || "#fff"}">${m.t} ${m.p > 0 ? "• " + m.p : ""}${spreadLabel}</small>`;

        if ((p.taunt > 0 || p.item === "assault-vest") && m.c === "status") btn.disabled = true;
        if (p.encore > 0 && p.lastMove && m.n !== p.lastMove) btn.disabled = true;
        if (isChoiceLocked && m.n !== p.choiceLockedMove) btn.disabled = true;
        if (m.n === "Fake Out" && !p.firstTurn) btn.disabled = true;

        btn.onclick = () => {
            if (isTurnProcessing) return;
            if (isDoubleBattle) {
                queueDoubleMove(m);
            } else {
                executeTurn(m);
            }
        };
        ctrl.appendChild(btn);
    });

    if (movePanel) movePanel.style.display = "block";
    if (switchPanel) switchPanel.style.display = "none";
}

function queueDoubleMove(move) {
    const slotTeamIdx = doubleActiveSlot === 1 ? pIdx2 : pIdx;
    pendingDoubleActions.push({
        type: "move",
        slot: doubleActiveSlot,
        teamIdx: slotTeamIdx,
        move: move,
        targetSlot: doubleSelectedTarget,
        useTera: teraArmed
    });
    teraArmed = false;

    if (doubleActiveSlot === 0 && pIdx2 !== -1 && pIdx2 !== pIdx && playerTeam[pIdx2] && playerTeam[pIdx2].hp > 0) {
        doubleActiveSlot = 1;
        updateField();
        renderMoves();
    } else {
        executeDoubleTurn();
    }
}

function toggleSwitchMenu(show) {
    if (!show && forceSwitch) {
        writeLog("Você precisa escolher um Pokémon para entrar em campo!");
        return;
    }

    const movePanel = document.getElementById("move-panel");
    const switchPanel = document.getElementById("switch-panel");
    const switchTitle = document.getElementById("switch-panel-title");
    if (movePanel) movePanel.style.display = show ? "none" : "block";
    if (switchPanel) switchPanel.style.display = show ? "block" : "none";

    if (show) {
        const ctrl = document.getElementById("switch-controls");
        if (!ctrl) return;
        ctrl.innerHTML = "";

        const activeSlotToReplace = forceSwitch ? forceSwitchSlot : (isDoubleBattle ? doubleActiveSlot : 0);
        const currentTeamIdx = activeSlotToReplace === 1 ? pIdx2 : pIdx;
        const alreadyQueuedSwitchIndices = pendingDoubleActions
            .filter((a) => a.type === "switch")
            .map((a) => a.toIdx);

        if (switchTitle) {
            switchTitle.innerText = isDoubleBattle
                ? `SUBSTITUIR SLOT ${activeSlotToReplace + 1}`
                : "ESCOLHA O SUBSTITUTO";
        }

        playerTeam.forEach((pk, i) => {
            const btn = document.createElement("button");
            btn.className = "btn btn-switch";
            btn.style.marginTop = "0";
            btn.innerHTML = `${pk.name} (${Math.ceil(pk.hp)} HP)`;
            const isCurrentlyOnField = i === pIdx || (isDoubleBattle && i === pIdx2);
            btn.disabled = pk.hp <= 0 || isCurrentlyOnField || alreadyQueuedSwitchIndices.includes(i);

            btn.onclick = () => {
                if (isDoubleBattle && !forceSwitch) {
                    teraArmed = false;
                    pendingDoubleActions.push({
                        type: "switch",
                        slot: doubleActiveSlot,
                        fromIdx: currentTeamIdx,
                        toIdx: i
                    });
                    if (switchPanel) switchPanel.style.display = "none";

                    if (doubleActiveSlot === 0 && pIdx2 !== -1 && pIdx2 !== pIdx && playerTeam[pIdx2] && playerTeam[pIdx2].hp > 0) {
                        doubleActiveSlot = 1;
                        updateField();
                        renderMoves();
                    } else {
                        executeDoubleTurn();
                    }
                    return;
                }

                performPlayerSwitch(activeSlotToReplace, i, forceSwitch);
            };
            ctrl.appendChild(btn);
        });
    }
}

function performPlayerSwitch(slot, newTeamIdx, wasForced) {
    const oldTeamIdx = slot === 1 ? pIdx2 : pIdx;
    const oldP = playerTeam[oldTeamIdx];
    const switchPanel = document.getElementById("switch-panel");
    const needsEnemyAttackAfter = forceSwitchNeedsEnemyTurn;

    if (oldP) {
        if (oldP.ability === "Regenerator" && oldP.hp > 0) {
            oldP.hp = Math.min(oldP.maxHp, oldP.hp + (oldP.maxHp / 3));
            writeLog(`${oldP.name} recuperou parte do seu HP ao sair de campo devido ao Regenerator!`);
        }
        oldP.drowsy = 0;
        oldP.flinch = false;
        oldP.taunt = 0;
        oldP.encore = 0;
        oldP.choiceLockedMove = null;
        oldP.leechSeeded = false;
        oldP.toxicCounter = 1;
        oldP.illusionDisguise = null;
        oldP.helpingHandBoost = false;
        oldP.ragePowderActive = false;
        oldP.firstTurn = true;
    }

    if (slot === 1) pIdx2 = newTeamIdx;
    else pIdx = newTeamIdx;

    const newP = playerTeam[newTeamIdx];
    newP.firstTurn = true;
    newP.choiceLockedMove = null;

    if (batonPassMods) {
        const base = POKEDEX.find((x) => x.name === newP.name);
        if (base) {
            newP.atk = base.atk * batonPassMods.atk;
            newP.def = base.def * batonPassMods.def;
            newP.spa = base.spa * batonPassMods.spa;
            newP.spd = base.spd * batonPassMods.spd;
            newP.spe = Math.floor(base.spe * batonPassMods.spe);
            writeLog(`${newP.name} assumiu recebendo os status alterados!`);
        }
        batonPassMods = null;
    }

    forceSwitch = false;
    forceSwitchNeedsEnemyTurn = false;
    if (switchPanel) switchPanel.style.display = "none";

    updateField();
    const oppRef = getFirstAliveEnemy();
    if (oppRef) checkEntryAbilities(newP, oppRef, true, slot);
    updateField();

    if (newP.hp <= 0) return;

    if (wasForced) {
        if (isDoubleBattle) {
            if (playerTeam[pIdx].hp <= 0 && playerTeam.some((x, idx) => x.hp > 0 && idx !== pIdx2)) {
                forceSwitch = true;
                forceSwitchSlot = 0;
                toggleSwitchMenu(true);
                return;
            }
            if (pIdx2 !== -1 && playerTeam[pIdx2].hp <= 0 && playerTeam.some((x, idx) => x.hp > 0 && idx !== pIdx)) {
                forceSwitch = true;
                forceSwitchSlot = 1;
                toggleSwitchMenu(true);
                return;
            }
            if (pendingDoubleQueue.length > 0 || doubleActionWasPivot) {
                doubleActionWasPivot = false;
                continueDoubleQueue();
                return;
            }
            startDoubleCommandCycle();
        } else if (needsEnemyAttackAfter && enemyTeam[eIdx] && enemyTeam[eIdx].hp > 0) {
            enemyAttack();
        } else {
            renderMoves();
        }
    } else {
        enemyAttack();
    }
}

// ============================================================================
// [9] CONTROLE DE TURNO (SINGLE E DOUBLE), PRIORIDADES, TRICK ROOM E FIM DE TURNO
// ============================================================================
function getValidAIMoves(e) {
    const targetRef = getFirstAlivePlayer();
    const valid = e.moves.filter((m) => {
        if (CHOICE_ITEMS.includes(e.item) && e.choiceLockedMove && m.n !== e.choiceLockedMove) return false;
        if ((e.taunt > 0 || e.item === "assault-vest") && m.c === "status") return false;
        if (e.encore > 0 && e.lastMove && m.n !== e.lastMove) return false;
        if (m.n === "Fake Out" && !e.firstTurn) return false;
        if (m.n === "Stealth Rock" && playerHazards.stealthRock) return false;
        if (m.n === "Spikes" && playerHazards.spikes >= 3) return false;
        if (m.n === "Toxic Spikes" && playerHazards.toxicSpikes >= 2) return false;
        if (m.n === "Leech Seed" && targetRef && (targetRef.leechSeeded || targetRef.type.includes("Grass"))) return false;
        if (m.n === "Trick Room" && trickRoomTurns > 0) return false;
        if (m.n === "Tailwind" && enemyTailwindTurns > 0) return false;
        if (m.n === "Thunder Wave" && targetRef && (targetRef.paralyzed || targetRef.type.includes("Electric") || targetRef.type.includes("Ground"))) return false;
        if ((m.n === "Helping Hand" || m.n === "Rage Powder") && !isDoubleBattle) return false;
        return true;
    });
    return valid.length > 0 ? valid : e.moves;
}

function getEffectiveSpeed(pk) {
    let spe = pk.spe * (pk.item === "choice-scarf" ? 1.5 : 1);
    if (pk.paralyzed) spe *= 0.5;
    if (pk.ability === "Swift Swim" && weather.name === "Rain") spe *= 2;
    if (pk.ability === "Sand Rush" && weather.name === "Sandstorm") spe *= 2;
    if (pk.ability === "Chlorophyll" && weather.name === "Sun") spe *= 2;
    if (pk.ability === "Unburden" && pk.unburdenActive && pk.item === "none") spe *= 2;

    const isPlayerSide = playerTeam.includes(pk);
    if (isPlayerSide && playerTailwindTurns > 0) spe *= 2;
    if (!isPlayerSide && enemyTailwindTurns > 0) spe *= 2;

    return spe;
}

function getMovePriority(pk, move) {
    let prio = (move.c === "status" && pk.ability === "Prankster") ? 1 : 0;
    const priorityMoves = [
        "Extreme Speed", "Quick Attack", "Shadow Sneak", "Mach Punch",
        "Bullet Punch", "Sucker Punch", "First Impression", "King's Shield",
        "Protect", "Ice Shard", "Jet Punch", "Aqua Jet", "Vacuum Wave", "Thunderclap"
    ];
    if (priorityMoves.includes(move.n)) prio = 1;
    if (move.n === "Grassy Glide" && terrain.name === "Grassy") prio = 1;
    if (pk.ability === "Gale Wings" && move.t === "Flying" && pk.hp === pk.maxHp) prio = Math.max(prio, 1);
    if (move.n === "Extreme Speed" || move.n === "Rage Powder") prio = 2;
    if (move.n === "Fake Out") prio = 3;
    if (move.n === "Helping Hand") prio = 5;
    if (move.n === "Trick Room") prio = -7;
    return prio;
}

function maybeEnemyTerastallize(ePk) {
    if (enemyTeraUsed || !ePk || ePk.hp <= 0 || ePk.isTerastallized) return;
    if (ePk.hp < ePk.maxHp * 0.65 || Math.random() < 0.25) {
        activateTerastallize(ePk, false);
    }
}

async function executeTurn(move) {
    if (isTurnProcessing) return;
    isTurnProcessing = true;

    try {
        const p = playerTeam[pIdx];
        const e = enemyTeam[eIdx];
        const movePanel = document.getElementById("move-panel");

        p.flinch = false;
        e.flinch = false;
        p.helpingHandBoost = false;
        e.helpingHandBoost = false;
        p.ragePowderActive = false;
        e.ragePowderActive = false;
        p.hasActedThisTurn = false;
        e.hasActedThisTurn = false;

        if (movePanel) movePanel.style.display = "none";

        if (teraArmed && !playerTeraUsed) {
            activateTerastallize(p, true);
        }
        maybeEnemyTerastallize(e);

        const validEMoves = getValidAIMoves(e);
        const eMove = validEMoves[Math.floor(Math.random() * validEMoves.length)];

        p.plannedMove = move;
        e.plannedMove = eMove;

        const pPriority = getMovePriority(p, move);
        const ePriority = getMovePriority(e, eMove);

        const pSpe = getEffectiveSpeed(p);
        const eSpe = getEffectiveSpeed(e);

        p.protect = false;
        e.protect = false;
        p.kingsShield = false;
        e.kingsShield = false;

        let pGoesFirst = false;
        if (pPriority > ePriority) pGoesFirst = true;
        else if (pPriority < ePriority) pGoesFirst = false;
        else if (trickRoomTurns > 0) {
            pGoesFirst = pSpe <= eSpe;
        } else if (pSpe >= eSpe) pGoesFirst = true;

        if (pGoesFirst) {
            if (move.n === "Baton Pass" || move.n === "U-turn" || move.n === "Volt Switch") {
                forceSwitchNeedsEnemyTurn = true;
            }
            await attack(p, e, move, true, pPriority, 0, 0);
            if (enemyTeam[eIdx] && enemyTeam[eIdx].hp > 0 && playerTeam[pIdx] && playerTeam[pIdx].hp > 0 && !forceSwitch) {
                forceSwitchNeedsEnemyTurn = false;
                await attack(enemyTeam[eIdx], playerTeam[pIdx], eMove, false, ePriority, 0, 0);
            }
        } else {
            await attack(e, p, eMove, false, ePriority, 0, 0);
            if (playerTeam[pIdx] && playerTeam[pIdx].hp > 0 && enemyTeam[eIdx] && enemyTeam[eIdx].hp > 0 && !forceSwitch) {
                await attack(playerTeam[pIdx], enemyTeam[eIdx], move, true, pPriority, 0, 0);
            }
        }

        if (playerTeam[pIdx] && playerTeam[pIdx].hp > 0 && enemyTeam[eIdx] && enemyTeam[eIdx].hp > 0 && !forceSwitch) {
            applyEndOfTurnEffects();
            if (playerTeam[pIdx].hp <= 0) handleFaint(true, 0);
            if (enemyTeam[eIdx] && enemyTeam[eIdx].hp <= 0 && playerTeam.some((x) => x.hp > 0)) handleFaint(false, 0);
            if (!forceSwitch && playerTeam[pIdx].hp > 0 && enemyTeam[eIdx] && enemyTeam[eIdx].hp > 0) {
                renderMoves();
            }
        }
    } finally {
        isTurnProcessing = false;
    }
}

// --- EXECUÇÃO DE TURNO EM BATALHA DUPLA (2v2) ---
async function executeDoubleTurn() {
    if (isTurnProcessing) return;
    isTurnProcessing = true;

    try {
        const movePanel = document.getElementById("move-panel");
        const targetBar = document.getElementById("double-target-bar");
        if (movePanel) movePanel.style.display = "none";
        if (targetBar) targetBar.style.display = "none";

        getActivePlayerIndices().forEach((idx) => {
            playerTeam[idx].flinch = false;
            playerTeam[idx].protect = false;
            playerTeam[idx].kingsShield = false;
            playerTeam[idx].helpingHandBoost = false;
            playerTeam[idx].ragePowderActive = false;
            playerTeam[idx].hasActedThisTurn = false;
            playerTeam[idx].plannedMove = null;
        });
        getActiveEnemyIndices().forEach((idx) => {
            enemyTeam[idx].flinch = false;
            enemyTeam[idx].protect = false;
            enemyTeam[idx].kingsShield = false;
            enemyTeam[idx].helpingHandBoost = false;
            enemyTeam[idx].ragePowderActive = false;
            enemyTeam[idx].hasActedThisTurn = false;
            enemyTeam[idx].plannedMove = null;
        });

        const switchActions = pendingDoubleActions.filter((a) => a.type === "switch");
        for (const sw of switchActions) {
            const oldP = playerTeam[sw.fromIdx];
            if (oldP) {
                if (oldP.ability === "Regenerator" && oldP.hp > 0) {
                    oldP.hp = Math.min(oldP.maxHp, oldP.hp + (oldP.maxHp / 3));
                    writeLog(`${oldP.name} recuperou parte do seu HP ao sair de campo devido ao Regenerator!`);
                }
                oldP.drowsy = 0;
                oldP.flinch = false;
                oldP.taunt = 0;
                oldP.encore = 0;
                oldP.choiceLockedMove = null;
                oldP.leechSeeded = false;
                oldP.toxicCounter = 1;
                oldP.illusionDisguise = null;
                oldP.helpingHandBoost = false;
                oldP.ragePowderActive = false;
                oldP.firstTurn = true;
            }
            if (sw.slot === 1) pIdx2 = sw.toIdx;
            else pIdx = sw.toIdx;

            const newP = playerTeam[sw.toIdx];
            newP.firstTurn = true;
            newP.choiceLockedMove = null;
            writeLog(`Você enviou ${newP.name}!`);
            updateField();
            const oppRef = getFirstAliveEnemy();
            if (oppRef) checkEntryAbilities(newP, oppRef, true, sw.slot);
            updateField();
            await new Promise((r) => setTimeout(r, 500));
        }

        const moveActions = pendingDoubleActions.filter((a) => a.type === "move");
        for (const act of moveActions) {
            const userPk = playerTeam[act.teamIdx];
            if (act.useTera && !playerTeraUsed && userPk && userPk.hp > 0) {
                activateTerastallize(userPk, true);
            }
        }

        const activeEnemies = getActiveEnemyIndices();
        if (!enemyTeraUsed && activeEnemies.length > 0) {
            const candidate = enemyTeam[activeEnemies[0]];
            maybeEnemyTerastallize(candidate);
        }

        const queue = [];

        moveActions.forEach((act) => {
            const userPk = playerTeam[act.teamIdx];
            if (userPk && userPk.hp > 0) {
                userPk.plannedMove = act.move;
                queue.push({
                    isP: true,
                    slot: act.slot,
                    teamIdx: act.teamIdx,
                    move: act.move,
                    targetSlot: act.targetSlot,
                    priority: getMovePriority(userPk, act.move),
                    speed: getEffectiveSpeed(userPk)
                });
            }
        });

        activeEnemies.forEach((eTeamIdx) => {
            const ePk = enemyTeam[eTeamIdx];
            if (ePk && ePk.hp > 0) {
                const validMoves = getValidAIMoves(ePk);
                const chosenMove = validMoves[Math.floor(Math.random() * validMoves.length)];
                ePk.plannedMove = chosenMove;
                const alivePlayers = getActivePlayerIndices();
                const chosenTargetTeamIdx = alivePlayers.length > 0
                    ? alivePlayers[Math.floor(Math.random() * alivePlayers.length)]
                    : pIdx;
                const targetSlot = chosenTargetTeamIdx === pIdx2 ? 1 : 0;

                queue.push({
                    isP: false,
                    slot: eTeamIdx === eIdx2 ? 1 : 0,
                    teamIdx: eTeamIdx,
                    move: chosenMove,
                    targetSlot: targetSlot,
                    priority: getMovePriority(ePk, chosenMove),
                    speed: getEffectiveSpeed(ePk)
                });
            }
        });

        queue.sort((a, b) => {
            if (b.priority !== a.priority) return b.priority - a.priority;
            if (trickRoomTurns > 0) return a.speed - b.speed;
            return b.speed - a.speed;
        });

        pendingDoubleQueue = queue;
        await processDoubleQueueLoop();
    } finally {
        isTurnProcessing = false;
    }
}

async function continueDoubleQueue() {
    if (isTurnProcessing) return;
    isTurnProcessing = true;
    try {
        await processDoubleQueueLoop();
    } finally {
        isTurnProcessing = false;
    }
}

async function processDoubleQueueLoop() {
    while (pendingDoubleQueue.length > 0) {
        if (forceSwitch) return;
        const action = pendingDoubleQueue.shift();
        const attacker = action.isP ? playerTeam[action.teamIdx] : enemyTeam[action.teamIdx];
        if (!attacker || attacker.hp <= 0) continue;

        const isAllFieldSpread = ALL_FIELD_MOVES.includes(action.move.n) && action.move.c !== "status";
        const isFoeSpread = FOE_SPREAD_MOVES.includes(action.move.n) && action.move.c !== "status";

        if (isAllFieldSpread || isFoeSpread) {
            const targetsList = [];

            const oppIndices = action.isP ? getActiveEnemyIndices() : getActivePlayerIndices();
            oppIndices.forEach((defTeamIdx) => {
                const defender = action.isP ? enemyTeam[defTeamIdx] : playerTeam[defTeamIdx];
                const defSlot = action.isP
                    ? (defTeamIdx === eIdx2 ? 1 : 0)
                    : (defTeamIdx === pIdx2 ? 1 : 0);
                targetsList.push({ defender, defSlot, defIsPlayer: !action.isP });
            });

            if (isAllFieldSpread) {
                const allyIndices = action.isP ? getActivePlayerIndices() : getActiveEnemyIndices();
                allyIndices.forEach((allyTeamIdx) => {
                    if (allyTeamIdx !== action.teamIdx) {
                        const allyDef = action.isP ? playerTeam[allyTeamIdx] : enemyTeam[allyTeamIdx];
                        const allySlot = action.isP
                            ? (allyTeamIdx === pIdx2 ? 1 : 0)
                            : (allyTeamIdx === eIdx2 ? 1 : 0);
                        targetsList.push({ defender: allyDef, defSlot: allySlot, defIsPlayer: action.isP });
                    }
                });
            }

            if (targetsList.length === 0) break;

            for (let i = 0; i < targetsList.length; i++) {
                const tInfo = targetsList[i];
                if (!tInfo.defender || tInfo.defender.hp <= 0) continue;

                const realDefSlot = tInfo.defIsPlayer
                    ? (playerTeam[pIdx2] === tInfo.defender ? 1 : 0)
                    : (enemyTeam[eIdx2] === tInfo.defender ? 1 : 0);

                await attack(
                    attacker,
                    tInfo.defender,
                    action.move,
                    action.isP,
                    action.priority,
                    action.slot,
                    realDefSlot,
                    tInfo.defIsPlayer,
                    targetsList.length
                );
                if (!enemyTeam.some((x) => x.hp > 0) || !playerTeam.some((x) => x.hp > 0)) break;
            }
        } else {
            let defender = null;
            let defSlot = action.targetSlot;

            const canBeRedirected = !attacker.type.includes("Grass") && attacker.item !== "safety-goggles" && action.move.n !== "Helping Hand";
            if (action.isP) {
                const rageEnemyIdx = getActiveEnemyIndices().find((idx) => enemyTeam[idx].ragePowderActive);
                if (canBeRedirected && rageEnemyIdx !== undefined) {
                    defender = enemyTeam[rageEnemyIdx];
                    defSlot = rageEnemyIdx === eIdx2 ? 1 : 0;
                } else {
                    const preferredIdx = action.targetSlot === 1 ? eIdx2 : eIdx;
                    if (preferredIdx !== -1 && enemyTeam[preferredIdx] && enemyTeam[preferredIdx].hp > 0) {
                        defender = enemyTeam[preferredIdx];
                        defSlot = preferredIdx === eIdx2 ? 1 : 0;
                    } else {
                        const fallbackIndices = getActiveEnemyIndices();
                        if (fallbackIndices.length > 0) {
                            const fbIdx = fallbackIndices[0];
                            defender = enemyTeam[fbIdx];
                            defSlot = fbIdx === eIdx2 ? 1 : 0;
                        }
                    }
                }
            } else {
                const ragePlayerIdx = getActivePlayerIndices().find((idx) => playerTeam[idx].ragePowderActive);
                if (canBeRedirected && ragePlayerIdx !== undefined) {
                    defender = playerTeam[ragePlayerIdx];
                    defSlot = ragePlayerIdx === pIdx2 ? 1 : 0;
                } else {
                    const preferredIdx = action.targetSlot === 1 ? pIdx2 : pIdx;
                    if (preferredIdx !== -1 && playerTeam[preferredIdx] && playerTeam[preferredIdx].hp > 0) {
                        defender = playerTeam[preferredIdx];
                        defSlot = preferredIdx === pIdx2 ? 1 : 0;
                    } else {
                        const fallbackIndices = getActivePlayerIndices();
                        if (fallbackIndices.length > 0) {
                            const fbIdx = fallbackIndices[0];
                            defender = playerTeam[fbIdx];
                            defSlot = fbIdx === pIdx2 ? 1 : 0;
                        }
                    }
                }
            }

            if (defender && defender.hp > 0) {
                await attack(attacker, defender, action.move, action.isP, action.priority, action.slot, defSlot, !action.isP, 1);
            }
        }

        if (!enemyTeam.some((x) => x.hp > 0) || !playerTeam.some((x) => x.hp > 0)) {
            pendingDoubleQueue = [];
            break;
        }
        if (forceSwitch) return;
    }

    if (playerTeam.some((x) => x.hp > 0) && enemyTeam.some((x) => x.hp > 0) && !forceSwitch) {
        applyEndOfTurnEffects();

        if (playerTeam[pIdx] && playerTeam[pIdx].hp <= 0) handleFaint(true, 0);
        if (pIdx2 !== -1 && playerTeam[pIdx2] && playerTeam[pIdx2].hp <= 0 && !forceSwitch) handleFaint(true, 1);

        if (enemyTeam[eIdx] && enemyTeam[eIdx].hp <= 0 && playerTeam.some((x) => x.hp > 0)) handleFaint(false, 0);
        if (eIdx2 !== -1 && enemyTeam[eIdx2] && enemyTeam[eIdx2].hp <= 0 && playerTeam.some((x) => x.hp > 0)) handleFaint(false, 1);

        if (!forceSwitch && playerTeam.some((x) => x.hp > 0) && enemyTeam.some((x) => x.hp > 0)) {
            startDoubleCommandCycle();
        }
    }
}

function applyEndOfTurnEffects() {
    const activeList = [
        ...getActivePlayerIndices().map((i) => playerTeam[i]),
        ...getActiveEnemyIndices().map((i) => enemyTeam[i])
    ];

    if (weather.name !== "none") {
        if (weather.name === "Sandstorm") {
            activeList.forEach((pk) => {
                if (pk.hp > 0 && !pk.type.includes("Rock") && !pk.type.includes("Ground") && !pk.type.includes("Steel") && pk.ability !== "Magic Guard" && pk.item !== "safety-goggles") {
                    pk.hp = Math.max(0, pk.hp - (pk.maxHp / 16));
                    writeLog(`${pk.name} sofreu dano da Tempestade de Areia!`);
                }
            });
        } else if (weather.name === "Rain") {
            activeList.forEach((pk) => {
                if (pk.hp > 0 && pk.ability === "Rain Dish" && pk.hp < pk.maxHp) {
                    pk.hp = Math.min(pk.maxHp, pk.hp + (pk.maxHp / 16));
                    writeLog(`${pk.name} recuperou HP com a chuva devido ao Rain Dish!`);
                }
            });
        } else if (weather.name === "Sun") {
            activeList.forEach((pk) => {
                if (pk.hp > 0 && pk.ability === "Solar Power" && pk.ability !== "Magic Guard") {
                    pk.hp = Math.max(0, pk.hp - (pk.maxHp / 8));
                    writeLog(`${pk.name} perdeu HP pelo calor intenso do Solar Power!`);
                }
            });
        }
        weather.turns--;
        if (weather.turns === 0) {
            const endedWeather = weather.name;
            weather.name = "none";
            if (endedWeather === "Sandstorm") writeLog("A tempestade de areia cessou!");
            else if (endedWeather === "Rain") writeLog("A chuva parou!");
            else if (endedWeather === "Sun") writeLog("O sol voltou ao normal!");
        }
    }

    if (terrain.name !== "none") {
        if (terrain.name === "Grassy") {
            activeList.forEach((pk) => {
                if (pk.hp > 0 && pk.hp < pk.maxHp && isGrounded(pk)) {
                    pk.hp = Math.min(pk.maxHp, pk.hp + (pk.maxHp / 16));
                    writeLog(`${pk.name} recuperou um pouco de HP com o Campo de Grama!`);
                }
            });
        }
        terrain.turns--;
        if (terrain.turns === 0) {
            terrain.name = "none";
            writeLog("O terreno especial do campo desapareceu!");
        }
    }

    if (trickRoomTurns > 0) {
        trickRoomTurns--;
        if (trickRoomTurns === 0) {
            writeLog("As dimensões distorcidas do Trick Room voltaram ao normal!");
        }
    }

    if (playerTailwindTurns > 0) {
        playerTailwindTurns--;
        if (playerTailwindTurns === 0) {
            writeLog("O Tailwind da sua equipe cessou!");
        }
    }

    if (enemyTailwindTurns > 0) {
        enemyTailwindTurns--;
        if (enemyTailwindTurns === 0) {
            writeLog("O Tailwind da equipe adversária cessou!");
        }
    }

    updateFieldConditionsVisuals();

    getActivePlayerIndices().forEach((idx) => {
        const pk = playerTeam[idx];
        const oppRef = getFirstAliveEnemy();
        if (pk && pk.hp > 0 && pk.leechSeeded && oppRef && oppRef.hp > 0) {
            const drain = Math.max(1, Math.floor(pk.maxHp / 8));
            if (pk.ability !== "Magic Guard") {
                pk.hp = Math.max(0, pk.hp - drain);
                oppRef.hp = Math.min(oppRef.maxHp, oppRef.hp + drain);
                writeLog(`Leech Seed sugou a energia de ${pk.name} para ${oppRef.name}!`);
            }
        }
    });

    getActiveEnemyIndices().forEach((idx) => {
        const epk = enemyTeam[idx];
        const pRef = getFirstAlivePlayer();
        if (epk && epk.hp > 0 && epk.leechSeeded && pRef && pRef.hp > 0) {
            const drain = Math.max(1, Math.floor(epk.maxHp / 8));
            if (epk.ability !== "Magic Guard") {
                epk.hp = Math.max(0, epk.hp - drain);
                pRef.hp = Math.min(pRef.maxHp, pRef.hp + drain);
                writeLog(`Leech Seed sugou a energia de ${epk.name} para ${pRef.name}!`);
            }
        }
    });

    activeList.forEach((pk) => {
        if (pk.hp > 0) {
            if (pk.ability === "Speed Boost") {
                pk.spe = Math.floor(pk.spe * 1.5);
                writeLog(`A Velocidade de ${pk.name} aumentou com Speed Boost!`);
            }

            if (pk.drowsy > 0) {
                pk.drowsy--;
                if (pk.drowsy === 0) {
                    if (terrain.name === "Electric" && isGrounded(pk)) {
                        writeLog(`O Campo Elétrico impediu ${pk.name} de dormir!`);
                    } else {
                        pk.sleep = 3;
                        writeLog(`${pk.name} adormeceu devido ao cansaço!`);
                    }
                }
            }

            if (pk.taunt > 0) {
                pk.taunt--;
                if (pk.taunt === 0) writeLog(`O efeito de Taunt em ${pk.name} acabou!`);
            }
            if (pk.encore > 0) {
                pk.encore--;
                if (pk.encore === 0) writeLog(`O Encore de ${pk.name} acabou!`);
            }

            if (pk.item === "lum-berry" && (pk.poison || pk.burn || pk.paralyzed || pk.frozen || pk.sleep > 0)) {
                pk.poison = false;
                pk.badlyPoisoned = false;
                pk.toxicCounter = 1;
                pk.burn = false;
                pk.paralyzed = false;
                pk.frozen = false;
                pk.sleep = 0;
                pk.item = "none";
                if (pk.ability === "Unburden") pk.unburdenActive = true;
                writeLog(`${pk.name} comeu sua Lum Berry e curou seu status!`);
            }

            if (pk.item === "toxic-orb" && !pk.poison && !pk.burn && !pk.paralyzed && !pk.frozen && pk.sleep === 0 && !pk.type.includes("Poison") && !pk.type.includes("Steel")) {
                pk.poison = true;
                pk.badlyPoisoned = true;
                pk.toxicCounter = 1;
                writeLog(`${pk.name} foi gravemente envenenado pelo Toxic Orb!`);
            }
            if (pk.item === "flame-orb" && !pk.burn && !pk.poison && !pk.paralyzed && !pk.frozen && pk.sleep === 0 && !pk.type.includes("Fire")) {
                pk.burn = true;
                writeLog(`${pk.name} foi queimado pelo Flame Orb!`);
            }

            if (pk.burn && pk.ability !== "Magic Guard") {
                pk.hp = Math.max(0, pk.hp - (pk.maxHp / 16));
                writeLog(`${pk.name} sofreu dano da queimadura!`);
            }

            if (pk.ability === "Poison Heal" && pk.poison) {
                pk.hp = Math.min(pk.maxHp, pk.hp + (pk.maxHp / 8));
                writeLog(`${pk.name} recuperou HP com o Poison Heal!`);
            } else if (pk.poison && pk.ability !== "Magic Guard") {
                if (pk.badlyPoisoned) {
                    const toxDmg = Math.max(1, Math.floor((pk.maxHp / 16) * pk.toxicCounter));
                    pk.hp = Math.max(0, pk.hp - toxDmg);
                    pk.toxicCounter++;
                    writeLog(`${pk.name} sofreu dano crescente do veneno grave!`);
                } else {
                    pk.hp = Math.max(0, pk.hp - (pk.maxHp / 8));
                    writeLog(`${pk.name} sofreu dano do veneno!`);
                }
            }

            if (pk.item === "leftovers" && pk.hp < pk.maxHp) {
                pk.hp = Math.min(pk.maxHp, pk.hp + (pk.maxHp / 16));
                writeLog(`${pk.name} recuperou HP com o Leftovers!`);
            }

            if (pk.item === "black-sludge") {
                if (pk.type.includes("Poison")) {
                    pk.hp = Math.min(pk.maxHp, pk.hp + (pk.maxHp / 16));
                    writeLog(`${pk.name} recuperou HP com Black Sludge!`);
                } else if (pk.ability !== "Magic Guard") {
                    pk.hp = Math.max(0, pk.hp - (pk.maxHp / 8));
                    writeLog(`${pk.name} sofreu dano pelo Black Sludge!`);
                }
            }

            if (pk.item === "sitrus-berry" && pk.hp > 0 && pk.hp <= pk.maxHp * 0.5) {
                pk.hp = Math.min(pk.maxHp, pk.hp + (pk.maxHp * 0.25));
                pk.item = "none";
                if (pk.ability === "Unburden") pk.unburdenActive = true;
                writeLog(`${pk.name} comeu sua Sitrus Berry e recuperou HP!`);
            }

            if (pk.reflect > 0) {
                pk.reflect--;
                if (pk.reflect === 0) writeLog(`A barreira de luz de ${pk.name} desapareceu!`);
            }
        }
    });
    updateField();
}

// ============================================================================
// [10] ANIMAÇÕES VISUAIS E MOTOR DE ATAQUE / DANO / GOLPES DE STATUS / HAZARDS
// ============================================================================
async function playAttackEffect(isP, move, atkSlot = 0, defSlot = 0, defIsPlayer = !isP) {
    const statusWithVFX = ["Spore", "Toxic", "Yawn", "Will-O-Wisp", "Thunder Wave", "Taunt", "Encore", "Leech Seed", "Stealth Rock", "Spikes", "Toxic Spikes", "Trick Room", "Tailwind", "Defog", "Haze", "Helping Hand", "Rage Powder"];
    if (move.c === "status" && !statusWithVFX.includes(move.n)) return;

    const atkImgId = isP
        ? (atkSlot === 1 ? "player-poke-img-2" : "player-poke-img")
        : (atkSlot === 1 ? "enemy-poke-img-2" : "enemy-poke-img");
    const defImgId = defIsPlayer
        ? (defSlot === 1 ? "player-poke-img-2" : "player-poke-img")
        : (defSlot === 1 ? "enemy-poke-img-2" : "enemy-poke-img");

    const attacker = document.getElementById(atkImgId);
    const defender = document.getElementById(defImgId);
    const viewport = document.querySelector(".battle-viewport");
    const color = TYPE_COLORS[move.t] || "#fff";

    if (attacker) {
        if (move.c === "phys") {
            attacker.classList.add(isP ? "atk-phys-p" : "atk-phys-e");
        } else if (move.c === "spec") {
            attacker.style.filter = `drop-shadow(0 0 12px ${color}) brightness(1.5)`;
        }
    }

    await new Promise((r) => setTimeout(r, 200));

    if (defender && viewport && (move.c !== "status" || statusWithVFX.includes(move.n))) {
        if (!statusWithVFX.includes(move.n)) defender.classList.add("shake", "hit");
        const vfx = document.createElement("div");
        vfx.className = "vfx-element";
        vfx.style.backgroundColor = color;
        vfx.style.boxShadow = `0 0 25px ${color}`;
        vfx.style.width = "65px";
        vfx.style.height = "65px";
        const defRect = defender.getBoundingClientRect();
        const arenaRect = viewport.getBoundingClientRect();
        vfx.style.left = `${defRect.left - arenaRect.left + 35}px`;
        vfx.style.top = `${defRect.top - arenaRect.top + 35}px`;
        vfx.style.animation = "vfx-burst 0.4s forwards";
        viewport.appendChild(vfx);
        setTimeout(() => vfx.remove(), 400);
    }

    await new Promise((r) => setTimeout(r, 300));
    if (attacker) {
        attacker.classList.remove("atk-phys-p", "atk-phys-e");
        attacker.style.filter = "";
    }
    if (defender) {
        defender.classList.remove("shake", "hit");
    }
}

async function attack(atk, def, move, isP, movePriority = 0, atkSlot = 0, defSlot = 0, defIsPlayer = !isP, totalSpreadTargets = 1) {
    const atkName = atk.illusionDisguise ? atk.illusionDisguise.name : atk.name;
    const defName = def.illusionDisguise ? def.illusionDisguise.name : def.name;

    atk.hasActedThisTurn = true;
    if (CHOICE_ITEMS.includes(atk.item) && !atk.choiceLockedMove) {
        atk.choiceLockedMove = move.n;
    }

    if (atk.frozen) {
        if (move.t === "Fire" || Math.random() < 0.2) {
            atk.frozen = false;
            writeLog(`❄️ ${atkName} descongelou!`);
            updateField();
        } else {
            writeLog(`❄️ ${atkName} está congelado sólido e não conseguiu se mover!`);
            await new Promise((r) => setTimeout(r, 800));
            return;
        }
    }

    if (atk.sleep > 0) {
        writeLog(`${atkName} está dormindo profundamente!`);
        atk.sleep--;
        await new Promise((r) => setTimeout(r, 800));
        updateField();
        return;
    }

    if (atk.paralyzed && Math.random() < 0.25) {
        writeLog(`⚡ ${atkName} está paralisado e não conseguiu se mover!`);
        atk.firstTurn = false;
        await new Promise((r) => setTimeout(r, 800));
        return;
    }

    if (atk.flinch) {
        writeLog(`${atkName} hesitou e não conseguiu atacar devido ao golpe anterior!`);
        atk.flinch = false;
        atk.firstTurn = false;
        await new Promise((r) => setTimeout(r, 800));
        updateField();
        return;
    }

    if (atk.ability === "Stance Change") {
        if (move.c !== "status" && atk.def > atk.atk) {
            const tAtk = atk.atk;
            atk.atk = atk.def;
            atk.def = tAtk;
            const tSpa = atk.spa;
            atk.spa = atk.spd;
            atk.spd = tSpa;
            writeLog(`${atkName} mudou para a Forma de Lâmina!`);
        } else if (move.n === "King's Shield" && atk.atk > atk.def) {
            const tAtk = atk.atk;
            atk.atk = atk.def;
            atk.def = tAtk;
            const tSpa = atk.spa;
            atk.spa = atk.spd;
            atk.spd = tSpa;
            writeLog(`${atkName} mudou para a Forma de Escudo!`);
        }
    }

    let finalMoveType = move.t;
    let pixilateBonus = 1;
    if (atk.ability === "Pixilate" && finalMoveType === "Normal") {
        finalMoveType = "Fairy";
        pixilateBonus = 1.3;
    }

    const isFriendlyFire = isP === defIsPlayer;
    writeLog(`${atkName} usou ${move.n}${isDoubleBattle && move.c !== "status" ? ` em ${defName}${isFriendlyFire ? " (Aliado)" : ""}` : ""}!`);
    atk.lastMove = move.n;

    if (move.n === "Sucker Punch") {
        const targetPlannedMove = def.plannedMove;
        if (def.hasActedThisTurn || !targetPlannedMove || targetPlannedMove.c === "status") {
            writeLog("Mas falhou! Sucker Punch só funciona se o alvo estiver prestes a usar um ataque!");
            atk.firstTurn = false;
            await new Promise((r) => setTimeout(r, 800));
            return;
        }
    }

    if (terrain.name === "Psychic" && movePriority > 0 && isGrounded(def) && move.c !== "status") {
        writeLog(`O Campo Psíquico protegeu ${defName} contra golpes de prioridade!`);
        atk.firstTurn = false;
        await new Promise((r) => setTimeout(r, 800));
        return;
    }

    if (move.n === "Fake Out") {
        if (!atk.firstTurn) {
            writeLog("Mas falhou! Fake Out só funciona no primeiro turno em campo!");
            atk.firstTurn = false;
            await new Promise((r) => setTimeout(r, 800));
            return;
        }
        def.flinch = true;
    }
    atk.firstTurn = false;

    let effectiveAcc = move.a;
    if (weather.name === "Rain" && ["Hurricane", "Thunder"].includes(move.n)) {
        effectiveAcc = 100;
    }
    if (def.ability === "Snow Cloak" && atk.ability !== "Mold Breaker" && atk.ability !== "No Guard") {
        effectiveAcc *= 0.85;
    }
    if (atk.ability === "No Guard" || def.ability === "No Guard") {
        effectiveAcc = 100;
    }

    if (effectiveAcc < 100) {
        if (Math.random() * 100 >= effectiveAcc) {
            writeLog(`Mas o ataque de ${atkName} errou!`);
            await new Promise((r) => setTimeout(r, 800));
            updateField();
            return;
        }
    }

    await playAttackEffect(isP, move, atkSlot, defSlot, defIsPlayer);
    await new Promise((r) => setTimeout(r, 200));

    if (def.protect && move.c !== "status") {
        writeLog(`${defName} protegeu-se do ataque!`);
        if (def.kingsShield && move.c === "phys" && atk.ability !== "Unseen Fist") {
            if (atk.ability === "Mirror Armor") {
                def.atk *= 0.67;
                writeLog(`O Mirror Armor de ${atkName} refletiu a queda de Ataque do King's Shield!`);
            } else {
                atk.atk *= 0.67;
                writeLog(`O King's Shield de ${defName} reduziu o Ataque de ${atkName}!`);
            }
            updateField();
        }
        await new Promise((r) => setTimeout(r, 800));
        return;
    }
    if (def.protect && ["Spore", "Toxic", "Yawn", "Will-O-Wisp", "Thunder Wave", "Taunt", "Encore", "Leech Seed"].includes(move.n)) {
        writeLog(`${defName} protegeu-se do efeito!`);
        await new Promise((r) => setTimeout(r, 800));
        return;
    }

    if (move.c === "status") {
        const targetHazards = isP ? enemyHazards : playerHazards;

        if (move.n === "Tailwind") {
            if (isP) {
                playerTailwindTurns = 4;
                writeLog(`🍃 Um vento favorável soprou atrás da sua equipe por 4 turnos (Tailwind)!`);
            } else {
                enemyTailwindTurns = 4;
                writeLog(`🍃 Um vento favorável soprou atrás da equipe adversária por 4 turnos (Tailwind)!`);
            }
        } else if (move.n === "Defog") {
            playerHazards = { stealthRock: false, spikes: 0, toxicSpikes: 0 };
            enemyHazards = { stealthRock: false, spikes: 0, toxicSpikes: 0 };
            [...getActivePlayerIndices().map((i) => playerTeam[i]), ...getActiveEnemyIndices().map((i) => enemyTeam[i])].forEach((pk) => {
                if (pk) pk.reflect = 0;
            });
            writeLog(`🌪️ ${atkName} dissipou todas as armadilhas e barreiras de ambos os lados do campo!`);
        } else if (move.n === "Haze") {
            [...getActivePlayerIndices().map((i) => playerTeam[i]), ...getActiveEnemyIndices().map((i) => enemyTeam[i])].forEach((pk) => {
                if (pk && pk.hp > 0) {
                    const base = POKEDEX.find((x) => x.name === pk.name);
                    if (base) {
                        pk.atk = base.atk;
                        pk.def = base.def;
                        pk.spa = base.spa;
                        pk.spd = base.spd;
                        pk.spe = base.spe;
                    }
                }
            });
            writeLog(`🌫️ ${atkName} usou Haze! Todas as mudanças de status na arena foram resetadas!`);
        } else if (move.n === "Helping Hand") {
            const allyIndices = isP ? getActivePlayerIndices() : getActiveEnemyIndices();
            const allyTeam = isP ? playerTeam : enemyTeam;
            const allyIdx = allyIndices.find((idx) => allyTeam[idx] !== atk);
            if (isDoubleBattle && allyIdx !== undefined && allyTeam[allyIdx].hp > 0) {
                allyTeam[allyIdx].helpingHandBoost = true;
                writeLog(`🤝 ${atkName} está pronto para ajudar ${allyTeam[allyIdx].name} (+50% de poder)!`);
            } else {
                writeLog("Mas falhou, pois não há aliado em campo!");
            }
        } else if (move.n === "Rage Powder") {
            if (isDoubleBattle) {
                atk.ragePowderActive = true;
                writeLog(`🦋 ${atkName} espalhou pó irritante e chamou a atenção de todos os oponentes!`);
            } else {
                writeLog("Mas falhou!");
            }
        } else if (move.n === "Thunder Wave") {
            if (def.ability === "Good as Gold") writeLog(`Não afetou ${defName} devido à habilidade Good as Gold!`);
            else if (def.type.includes("Electric") || def.type.includes("Ground")) writeLog(`Não afetou ${defName}!`);
            else if (def.paralyzed || def.poison || def.burn || def.frozen || def.sleep > 0) writeLog("Mas falhou!");
            else {
                def.paralyzed = true;
                writeLog(`⚡ ${defName} ficou paralisado! Sua Velocidade caiu pela metade!`);
            }
        } else if (move.n === "Trick Room") {
            if (trickRoomTurns > 0) {
                trickRoomTurns = 0;
                writeLog(`${atkName} restaurou as dimensões normais do campo!`);
            } else {
                trickRoomTurns = 5;
                writeLog(`${atkName} distorceu as dimensões! Pokémon mais lentos atacarão primeiro por 5 turnos!`);
            }
        } else if (move.n === "Stealth Rock") {
            if (targetHazards.stealthRock) {
                writeLog("Mas já existem pedras flutuando no campo adversário!");
            } else {
                targetHazards.stealthRock = true;
                writeLog(`Pedras pontiagudas passaram a flutuar ao redor da equipe de ${defName}!`);
            }
        } else if (move.n === "Spikes") {
            if (targetHazards.spikes >= 3) {
                writeLog("Mas o máximo de 3 camadas de Spikes já foi atingido!");
            } else {
                targetHazards.spikes++;
                writeLog(`Uma camada de Spikes foi espalhada sob os pés da equipe de ${defName} (${targetHazards.spikes}/3)!`);
            }
        } else if (move.n === "Toxic Spikes") {
            if (targetHazards.toxicSpikes >= 2) {
                writeLog("Mas o máximo de 2 camadas de Toxic Spikes já foi atingido!");
            } else {
                targetHazards.toxicSpikes++;
                writeLog(`Armadilhas venenosas foram espalhadas no campo de ${defName} (${targetHazards.toxicSpikes}/2)!`);
            }
        } else if (move.n === "Leech Seed") {
            if (def.type.includes("Grass") || def.ability === "Good as Gold") {
                writeLog(`Não afetou ${defName}!`);
            } else if (def.leechSeeded) {
                writeLog(`${defName} já está infectado por Leech Seed!`);
            } else {
                def.leechSeeded = true;
                writeLog(`${defName} foi infectado por sementes sugadoras (Leech Seed)!`);
            }
        } else if (move.n === "Taunt") {
            if (def.ability === "Good as Gold") writeLog(`Não afetou ${defName} devido à habilidade Good as Gold!`);
            else {
                def.taunt = 3;
                writeLog(`${defName} caiu na provocação (Taunt) e não pode usar golpes de status!`);
            }
        } else if (move.n === "Encore") {
            if (def.ability === "Good as Gold" || !def.lastMove) writeLog("Mas falhou!");
            else {
                def.encore = 3;
                writeLog(`${defName} foi forçado a repetir ${def.lastMove} com Encore!`);
            }
        } else if (move.n === "Spore") {
            if (def.ability === "Good as Gold") writeLog(`Não afetou ${defName} devido à habilidade Good as Gold!`);
            else if (terrain.name === "Electric" && isGrounded(def)) writeLog(`O Campo Elétrico impediu ${defName} de dormir!`);
            else if (def.type.includes("Grass") || def.item === "safety-goggles") writeLog(`Não afetou ${defName}!`);
            else {
                def.sleep = 3;
                writeLog(`${defName} adormeceu!`);
            }
        } else if (move.n === "Yawn") {
            if (def.ability === "Good as Gold") writeLog(`Não afetou ${defName} devido à habilidade Good as Gold!`);
            else if (terrain.name === "Electric" && isGrounded(def)) writeLog(`O Campo Elétrico impediu ${defName} de ficar com sono!`);
            else if (def.sleep > 0 || def.drowsy > 0) writeLog("Mas falhou!");
            else {
                def.drowsy = 2;
                writeLog(`${defName} ficou com muito sono!`);
            }
        } else if (move.n === "Toxic") {
            if (def.ability === "Good as Gold") writeLog(`Não afetou ${defName} devido à habilidade Good as Gold!`);
            else if (def.type.includes("Poison") || def.type.includes("Steel")) writeLog(`Não afetou ${defName}!`);
            else if (def.poison) writeLog(`${defName} já está envenenado!`);
            else {
                def.poison = true;
                def.badlyPoisoned = true;
                def.toxicCounter = 1;
                writeLog(`${defName} foi gravemente envenenado!`);
            }
        } else if (move.n === "Will-O-Wisp") {
            if (def.ability === "Good as Gold") writeLog(`Não afetou ${defName} devido à habilidade Good as Gold!`);
            else if (def.type.includes("Fire")) writeLog(`Não afetou ${defName}!`);
            else if (def.burn) writeLog(`${defName} já está queimado!`);
            else {
                def.burn = true;
                writeLog(`${defName} sofreu queimaduras!`);
            }
        } else if (["Soft-Boiled", "Synthesis", "Wish", "Recover", "Slack Off", "Roost"].includes(move.n)) {
            let healRatio = 0.5;
            if (move.n === "Synthesis") {
                if (weather.name === "Sun") healRatio = 0.67;
                else if (weather.name !== "none") healRatio = 0.25;
            }
            atk.hp = Math.min(atk.maxHp, atk.hp + Math.floor(atk.maxHp * healRatio));
            writeLog(`${atkName} recuperou sua saúde!`);
        } else if (move.n === "Rest") {
            if (terrain.name === "Electric" && isGrounded(atk)) {
                writeLog(`O Campo Elétrico impediu ${atkName} de usar Rest!`);
            } else {
                atk.hp = atk.maxHp;
                atk.poison = false;
                atk.badlyPoisoned = false;
                atk.toxicCounter = 1;
                atk.burn = false;
                atk.paralyzed = false;
                atk.frozen = false;
                atk.sleep = 2;
                writeLog(`${atkName} dormiu e recuperou toda sua energia!`);
            }
        } else if (move.n === "Reflect" || move.n === "Light Screen") {
            atk.reflect = 5;
            writeLog(`Um escudo de luz protege a equipe de ${atkName}!`);
        } else if (move.n === "Protect" || move.n === "King's Shield") {
            atk.protect = true;
            if (move.n === "King's Shield") atk.kingsShield = true;
            writeLog(`${atkName} se protegeu contra ataques!`);
        } else if (move.n === "Baton Pass") {
            const alive = isP
                ? playerTeam.filter((x, i) => x.hp > 0 && i !== pIdx && i !== pIdx2)
                : enemyTeam.filter((x, i) => x.hp > 0 && i !== eIdx && i !== eIdx2);

            if (alive.length === 0) {
                writeLog("Mas falhou, pois não há aliados!");
            } else {
                const base = POKEDEX.find((x) => x.name === atk.name);
                if (base) {
                    batonPassMods = {
                        atk: atk.atk / base.atk,
                        def: atk.def / base.def,
                        spa: atk.spa / base.spa,
                        spd: atk.spd / base.spd,
                        spe: atk.spe / base.spe
                    };
                }
                writeLog(`${atkName} passou seus status para o próximo Pokémon!`);
                if (isP) {
                    forceSwitch = true;
                    forceSwitchSlot = atkSlot;
                    if (isDoubleBattle) doubleActionWasPivot = true;
                    toggleSwitchMenu(true);
                    return;
                } else {
                    const nextIdx = enemyTeam.findIndex((x, i) => x.hp > 0 && i !== eIdx && i !== eIdx2);
                    if (atkSlot === 1) eIdx2 = nextIdx;
                    else eIdx = nextIdx;
                    const newE = enemyTeam[nextIdx];
                    const bNew = POKEDEX.find((x) => x.name === newE.name);
                    if (bNew && batonPassMods) {
                        newE.atk = bNew.atk * batonPassMods.atk;
                        newE.def = bNew.def * batonPassMods.def;
                        newE.spa = bNew.spa * batonPassMods.spa;
                        newE.spd = bNew.spd * batonPassMods.spd;
                        newE.spe = Math.floor(bNew.spe * batonPassMods.spe);
                        batonPassMods = null;
                    }
                    updateField();
                    checkEntryAbilities(newE, atk, false, atkSlot);
                    updateField();
                    return;
                }
            }
        } else if (move.n === "Swords Dance") {
            atk.atk *= 2;
            writeLog(`O Ataque de ${atkName} subiu drasticamente!`);
        } else if (move.n === "Dragon Dance") {
            atk.atk *= 1.5;
            atk.spe *= 1.5;
            writeLog(`O Ataque e a Velocidade de ${atkName} subiram!`);
        } else if (move.n === "Nasty Plot") {
            atk.spa *= 2;
            writeLog(`O Ataque Especial de ${atkName} subiu drasticamente!`);
        } else if (move.n === "Calm Mind") {
            atk.spa *= 1.5;
            atk.spd *= 1.5;
            writeLog(`O Ataque Especial e a Defesa Especial de ${atkName} subiram!`);
        } else if (move.n === "Bulk Up") {
            atk.atk *= 1.5;
            atk.def *= 1.5;
            writeLog(`O Ataque e a Defesa de ${atkName} subiram!`);
        } else if (move.n === "Iron Defense") {
            atk.def *= 2;
            writeLog(`A Defesa de ${atkName} subiu drasticamente!`);
        }

        updateField();
        await new Promise((r) => setTimeout(r, 900));
        return;
    }

    if (atk.ability === "Protean" || atk.ability === "Libero") {
        if (atk.type.length !== 1 || atk.type[0] !== finalMoveType) {
            atk.type = [finalMoveType];
            writeLog(`${atkName} mudou sua tipagem para ${finalMoveType}!`);
        }
    }

    const bypassImmunities = atk.ability === "Mind's Eye";

    if (finalMoveType === "Ground" && !bypassImmunities) {
        if (def.type.includes("Flying") || (def.ability === "Levitate" && atk.ability !== "Mold Breaker")) {
            writeLog(`Não afetou ${defName}!`);
            await new Promise((r) => setTimeout(r, 800));
            return;
        }
    }

    if (finalMoveType === "Water" && def.ability === "Water Absorb" && atk.ability !== "Mold Breaker") {
        def.hp = Math.min(def.maxHp, def.hp + (def.maxHp * 0.25));
        writeLog(`O Water Absorb de ${defName} absorveu o ataque e recuperou HP!`);
        updateField();
        await new Promise((r) => setTimeout(r, 800));
        return;
    }
    if (finalMoveType === "Water" && def.ability === "Storm Drain" && atk.ability !== "Mold Breaker") {
        def.spa *= 1.5;
        writeLog(`O Storm Drain de ${defName} absorveu a água e aumentou seu Ataque Especial!`);
        updateField();
        await new Promise((r) => setTimeout(r, 800));
        return;
    }
    if (finalMoveType === "Fire" && def.ability === "Flash Fire" && atk.ability !== "Mold Breaker") {
        def.spa *= 1.5;
        def.atk *= 1.5;
        writeLog(`O Flash Fire de ${defName} absorveu o fogo e potencializou seus ataques!`);
        updateField();
        await new Promise((r) => setTimeout(r, 800));
        return;
    }
    if (finalMoveType === "Fire" && def.ability === "Thermal Exchange" && atk.ability !== "Mold Breaker") {
        def.atk *= 1.5;
        def.burn = false;
        writeLog(`O Thermal Exchange de ${defName} absorveu o calor e aumentou seu Ataque!`);
        updateField();
        await new Promise((r) => setTimeout(r, 800));
        return;
    }

    let mult = 1;
    def.type.forEach((t) => {
        let eff = (TYPE_CHART[finalMoveType] && TYPE_CHART[finalMoveType][t] !== undefined)
            ? TYPE_CHART[finalMoveType][t]
            : 1;

        if (eff === 0 && bypassImmunities && (finalMoveType === "Normal" || finalMoveType === "Fighting") && t === "Ghost") {
            eff = 1;
        }
        if (move.n === "Freeze-Dry" && t === "Water") {
            eff = 2;
        }
        mult *= eff;
    });

    if (mult === 0) {
        writeLog(`Não afetou ${defName}...`);
        await new Promise((r) => setTimeout(r, 800));
        return;
    }

    if (def.ability === "Wonder Guard" && atk.ability !== "Mold Breaker" && mult <= 1) {
        writeLog(`A habilidade Wonder Guard protegeu ${defName}!`);
        await new Promise((r) => setTimeout(r, 800));
        return;
    }

    if (def.ability === "Disguise" && def.disguiseIntact && atk.ability !== "Mold Breaker") {
        def.disguiseIntact = false;
        writeLog(`O disfarce de ${defName} serviu de escudo e evitou o dano!`);
        updateField();
        await new Promise((r) => setTimeout(r, 800));
        return;
    }

    let finalDamage = 0;

    if (move.n === "Seismic Toss") {
        finalDamage = 50;
    } else if (move.n === "Ruination") {
        finalDamage = Math.max(1, Math.floor(def.hp / 2));
    } else {
        let power = move.p * pixilateBonus;
        if (atk.helpingHandBoost) power *= 1.5;
        if (move.n === "Facade" && (atk.poison || atk.burn || atk.paralyzed)) power *= 2;
        if (move.n === "Knock Off" && def.item !== "none") power *= 1.5;
        if (move.n === "Gyro Ball") {
            const pSpe = getEffectiveSpeed(atk);
            const eSpe = getEffectiveSpeed(def);
            power = Math.min(150, Math.max(40, Math.floor(25 * (eSpe / Math.max(1, pSpe)))));
        }
        if (move.n === "Bullet Seed") {
            const hits = Math.floor(Math.random() * 4) + 2;
            power = power * hits;
            writeLog(`Acertou ${hits} vezes!`);
        }

        if (move.n === "Last Respects") {
            const team = isP ? playerTeam : enemyTeam;
            const faintedCount = team.filter((pk) => pk.hp <= 0).length;
            power = 50 + (50 * faintedCount);
        }

        if (move.n === "Eruption") {
            power = Math.max(1, Math.floor(150 * (atk.hp / atk.maxHp)));
        }

        if (atk.ability === "Technician" && move.p <= 60) power *= 1.5;
        if (atk.ability === "Sheer Force" && ["Earth Power", "Sludge Wave", "Flamethrower", "Ice Beam", "Thunderbolt", "Psychic", "Shadow Ball", "Energy Ball", "Moonblast", "Play Rough", "Iron Head", "Crunch", "Waterfall", "Rock Slide", "Dire Claw"].includes(move.n)) {
            power *= 1.3;
        }
        if (atk.ability === "Iron Fist" && PUNCH_MOVES.includes(move.n)) {
            power *= 1.2;
        }
        if (atk.ability === "Punk Rock" && SOUND_MOVES.includes(move.n)) {
            power *= 1.3;
        }
        if (def.ability === "Punk Rock" && SOUND_MOVES.includes(move.n)) {
            power *= 0.5;
        }

        if (atk.item === "muscle-band" && move.c === "phys") power *= 1.1;
        if (atk.item === "wise-glasses" && move.c === "spec") power *= 1.1;

        if (weather.name === "Rain") {
            if (finalMoveType === "Water" || move.n === "Hydro Steam") power *= 1.5;
            if (finalMoveType === "Fire") power *= 0.5;
        } else if (weather.name === "Sun") {
            if (finalMoveType === "Fire" || move.n === "Hydro Steam") power *= 1.5;
            if (finalMoveType === "Water" && move.n !== "Hydro Steam") power *= 0.5;
        }

        if (terrain.name === "Electric" && finalMoveType === "Electric" && isGrounded(atk)) power *= 1.3;
        if (terrain.name === "Grassy" && finalMoveType === "Grass" && isGrounded(atk)) power *= 1.3;
        if (terrain.name === "Grassy" && move.n === "Earthquake" && isGrounded(def)) power *= 0.5;
        if (terrain.name === "Psychic" && finalMoveType === "Psychic" && isGrounded(atk)) power *= 1.3;

        if (isDoubleBattle && SPREAD_MOVES.includes(move.n) && totalSpreadTargets > 1) {
            power *= 0.75;
        }

        let stab = 1;
        const hasCurrentType = atk.type.includes(finalMoveType);
        const hasOriginalType = atk.originalTypes && atk.originalTypes.includes(finalMoveType);

        if (atk.isTerastallized) {
            if (atk.teraType === finalMoveType && hasOriginalType) {
                stab = atk.ability === "Adaptability" ? 2.25 : 2.0;
            } else if (atk.teraType === finalMoveType || hasOriginalType) {
                stab = atk.ability === "Adaptability" ? 2.0 : 1.5;
            }
        } else if (hasCurrentType) {
            stab = atk.ability === "Adaptability" ? 2.0 : 1.5;
        }

        let aStat = move.c === "phys" ? atk.atk : atk.spa;
        let dStat = move.c === "phys" ? def.def : def.spd;

        if (atk.ability === "Unaware") {
            const baseDef = POKEDEX.find((x) => x.name === def.name);
            if (baseDef) dStat = move.c === "phys" ? baseDef.def : baseDef.spd;
        }
        if (def.ability === "Unaware") {
            const baseAtk = POKEDEX.find((x) => x.name === atk.name);
            if (baseAtk) aStat = move.c === "phys" ? baseAtk.atk : baseAtk.spa;
        }

        if (move.n === "Body Press") aStat = atk.def;
        if (move.n === "Psyshock" || move.n === "Psystrike") dStat = def.def;

        if (atk.item === "choice-band" && move.c === "phys") aStat *= 1.5;
        if (atk.item === "choice-specs" && move.c === "spec") aStat *= 1.5;
        if (def.item === "assault-vest" && move.c === "spec") dStat *= 1.5;
        if (def.item === "eviolite" && NOT_FULLY_EVOLVED.includes(def.name)) dStat *= 1.5;

        if (atk.burn && move.c === "phys" && atk.ability !== "Guts") {
            aStat *= 0.5;
        }
        if (atk.ability === "Guts" && (atk.burn || atk.poison || atk.paralyzed || atk.frozen || atk.sleep > 0) && move.c === "phys") {
            aStat *= 1.5;
        }

        if (atk.ability === "Beads of Ruin" && move.c === "spec") dStat *= 0.75;
        if (atk.ability === "Sword of Ruin" && move.c === "phys") dStat *= 0.75;
        if (def.ability === "Vessel of Ruin" && move.c === "spec") aStat *= 0.75;

        if (weather.name === "Sandstorm" && def.type.includes("Rock") && move.c === "spec") {
            dStat *= 1.5;
        }

        if (def.ability === "Thick Fat" && atk.ability !== "Mold Breaker" && (finalMoveType === "Fire" || finalMoveType === "Ice")) {
            aStat *= 0.5;
        }

        if (atk.ability === "Tough Claws" && move.c === "phys") power *= 1.3;

        let itemMod = 1;
        if (atk.item === "life-orb") itemMod *= 1.3;
        if (atk.item === "expert-belt" && mult > 1) itemMod *= 1.2;

        if (def.reflect > 0 && move.c === "phys") dStat *= 2;
        if (def.reflect > 0 && move.c === "spec") dStat *= 2;

        if (def.ability === "Multiscale" && def.hp === def.maxHp && atk.ability !== "Mold Breaker") {
            dStat *= 2;
        }

        let critChance = 0.0625;
        if (["Flower Trick", "Surging Strikes", "Frost Breath", "Storm Throw"].includes(move.n)) {
            critChance = 1.0;
        } else if (["Stone Edge", "Slash", "Leaf Blade", "Shadow Claw", "Night Slash", "Crabhammer", "Snipe Shot", "Spacial Rend"].includes(move.n)) {
            critChance = 0.125;
        }

        let isCrit = false;
        if (Math.random() < critChance) {
            isCrit = true;
            const critMult = atk.ability === "Sniper" ? 2.25 : 1.5;
            itemMod *= critMult;
            writeLog("💥 Um acerto crítico!");
        }

        const baseDamage = (((2 * 50 / 5 + 2) * power * (aStat / Math.max(1, dStat))) / 50 + 2);
        const randomFactor = (Math.floor(Math.random() * 16) + 85) / 100;
        finalDamage = Math.floor(baseDamage * stab * mult * itemMod * randomFactor);
        if (isCrit && finalDamage < 1) finalDamage = 1;
    }

    if (finalDamage < 1) finalDamage = 1;

    const wasFullHp = def.hp === def.maxHp;
    let survivedWithSash = false;

    if (wasFullHp && def.hp - finalDamage <= 0) {
        if (def.ability === "Sturdy" && atk.ability !== "Mold Breaker") {
            finalDamage = def.hp - 1;
            writeLog(`${defName} resistiu ao golpe graças à sua habilidade Sturdy!`);
        } else if (def.item === "focus-sash") {
            finalDamage = def.hp - 1;
            def.item = "none";
            survivedWithSash = true;
            if (def.ability === "Unburden") def.unburdenActive = true;
            writeLog(`${defName} segurou firme com o Focus Sash!`);
        }
    }

    def.hp = Math.max(0, def.hp - finalDamage);
    if (def.illusionDisguise && finalDamage > 0) {
        def.illusionDisguise = null;
        writeLog(`A ilusão de ${def.name} foi desfeita!`);
    }
    updateField();

    if (mult > 1) writeLog("É super efetivo!");
    else if (mult < 1) writeLog("Não é muito efetivo...");

    if (def.hp > 0 && finalDamage > 0 && def.ability === "Stamina") {
        def.def *= 1.5;
        writeLog(`A Defesa de ${defName} aumentou com Stamina!`);
        updateField();
    }

    if (def.hp > 0 && mult > 1 && def.item === "weakness-policy") {
        def.atk *= 2;
        def.spa *= 2;
        def.item = "none";
        if (def.ability === "Unburden") def.unburdenActive = true;
        writeLog(`A Weakness Policy de ${defName} ativou! Seu Ataque e Ataque Especial dobraram!`);
        updateField();
    }

    if (def.hp > 0 && !survivedWithSash && def.item === "sitrus-berry" && def.hp <= def.maxHp * 0.5) {
        def.hp = Math.min(def.maxHp, def.hp + (def.maxHp * 0.25));
        def.item = "none";
        if (def.ability === "Unburden") def.unburdenActive = true;
        writeLog(`${defName} comeu sua Sitrus Berry e recuperou HP!`);
        updateField();
    }

    if (def.hp > 0 && move.n === "Knock Off" && def.item !== "none") {
        writeLog(`${atkName} derrubou o item ${def.item} de ${defName}!`);
        def.item = "none";
        if (def.ability === "Unburden") def.unburdenActive = true;
    }

    if (atk.item === "shell-bell" && finalDamage > 0 && atk.hp > 0) {
        const healBell = Math.max(1, Math.floor(finalDamage / 8));
        atk.hp = Math.min(atk.maxHp, atk.hp + healBell);
        writeLog(`${atkName} recuperou um pouco de energia com Shell Bell!`);
        updateField();
    }

    if (def.hp > 0 && atk.ability !== "Sheer Force") {
        if (["Thunderbolt", "Thunder", "Wild Charge", "Discharge", "Volt Tackle"].includes(move.n) && !def.paralyzed && !def.poison && !def.burn && !def.frozen && def.sleep === 0 && !def.type.includes("Electric") && Math.random() < 0.1) {
            def.paralyzed = true;
            writeLog(`⚡ ${defName} ficou paralisado!`);
        } else if (["Flamethrower", "Flare Blitz", "Fire Punch", "Heat Wave", "Blue Flare"].includes(move.n) && !def.burn && !def.poison && !def.paralyzed && !def.frozen && def.sleep === 0 && !def.type.includes("Fire") && Math.random() < 0.1) {
            def.burn = true;
            writeLog(`🔥 ${defName} sofreu queimaduras!`);
        } else if (move.n === "Scald" || move.n === "Steam Eruption") {
            if (!def.burn && !def.poison && !def.paralyzed && !def.frozen && def.sleep === 0 && !def.type.includes("Fire") && Math.random() < 0.3) {
                def.burn = true;
                writeLog(`🔥 A água fervente queimou ${defName}!`);
            }
        } else if (["Ice Beam", "Ice Punch", "Ice Fang", "Freeze-Dry"].includes(move.n) && !def.frozen && !def.burn && !def.poison && !def.paralyzed && def.sleep === 0 && !def.type.includes("Ice") && Math.random() < 0.1) {
            def.frozen = true;
            writeLog(`❄️ ${defName} foi congelado sólido!`);
        } else if (["Sludge Bomb", "Sludge Wave", "Poison Jab", "Dire Claw"].includes(move.n) && !def.poison && !def.burn && !def.paralyzed && !def.frozen && def.sleep === 0 && !def.type.includes("Poison") && !def.type.includes("Steel") && Math.random() < 0.3) {
            def.poison = true;
            writeLog(`☠️ ${defName} foi envenenado!`);
        } else if (["Air Slash", "Iron Head", "Zen Headbutt", "Rock Slide", "Waterfall", "Dark Pulse", "Icicle Crash", "Ice Fang"].includes(move.n) && Math.random() < 0.2) {
            def.flinch = true;
        }
    }

    if (move.n === "Torch Song") {
        atk.spa *= 1.5;
        writeLog(`O Ataque Especial de ${atkName} aumentou!`);
    } else if (move.n === "Fiery Dance" && Math.random() < 0.5) {
        atk.spa *= 1.5;
        writeLog(`O Ataque Especial de ${atkName} aumentou com a dança!`);
    } else if (move.n === "Aqua Step") {
        atk.spe *= 1.5;
        writeLog(`A Velocidade de ${atkName} aumentou!`);
    } else if (move.n === "Rapid Spin") {
        atk.spe *= 1.5;
        if (isP) playerHazards = { stealthRock: false, spikes: 0, toxicSpikes: 0 };
        else enemyHazards = { stealthRock: false, spikes: 0, toxicSpikes: 0 };
        writeLog(`${atkName} girou velozmente, aumentou sua Velocidade e limpou o campo!`);
    } else if (move.n === "Close Combat" || move.n === "Headlong Rush" || move.n === "Dragon Ascent") {
        atk.def *= 0.67;
        atk.spd *= 0.67;
        writeLog(`As defesas de ${atkName} caíram após o golpe!`);
    } else if (move.n === "Overheat" || move.n === "Draco Meteor" || move.n === "Leaf Storm" || move.n === "Psycho Boost") {
        if (atk.ability === "Contrary") {
            atk.spa *= 2;
            writeLog(`O Ataque Especial de ${atkName} subiu drasticamente devido ao Contrary!`);
        } else {
            atk.spa *= 0.5;
            writeLog(`O Ataque Especial de ${atkName} caiu drasticamente!`);
        }
    } else if (move.n === "Make It Rain") {
        atk.spa *= 0.67;
        writeLog(`O Ataque Especial de ${atkName} caiu!`);
    } else if (["Giga Drain", "Drain Punch", "Leech Life", "Horn Leech"].includes(move.n)) {
        const healAmt = Math.max(1, Math.floor(finalDamage * 0.5));
        atk.hp = Math.min(atk.maxHp, atk.hp + healAmt);
        writeLog(`${atkName} absorveu energia de ${defName}!`);
        updateField();
    } else if (["Flare Blitz", "Brave Bird", "Wood Hammer", "Volt Tackle", "Wave Crash", "Head Smash"].includes(move.n) && atk.ability !== "Magic Guard") {
        const recoil = Math.max(1, Math.floor(finalDamage * 0.33));
        atk.hp = Math.max(0, atk.hp - recoil);
        writeLog(`${atkName} sofreu dano de recuo!`);
        updateField();
    }

    if (move.c === "phys" && atk.hp > 0) {
        if (def.item === "rocky-helmet" && atk.ability !== "Magic Guard") {
            atk.hp = Math.max(0, atk.hp - (atk.maxHp / 6));
            writeLog(`${atkName} se machucou no Rocky Helmet de ${defName}!`);
            updateField();
        }
        if ((def.ability === "Rough Skin" || def.ability === "Iron Barbs") && atk.ability !== "Magic Guard") {
            atk.hp = Math.max(0, atk.hp - (atk.maxHp / 8));
            writeLog(`${atkName} foi ferido pela habilidade ${def.ability} de ${defName}!`);
            updateField();
        }
        if (def.ability === "Flame Body" && !atk.burn && !atk.poison && !atk.paralyzed && !atk.frozen && atk.sleep === 0 && !atk.type.includes("Fire") && Math.random() < 0.3) {
            atk.burn = true;
            writeLog(`🔥 ${atkName} queimou-se no Flame Body de ${defName}!`);
            updateField();
        }
        if (def.ability === "Static" && !atk.paralyzed && !atk.poison && !atk.burn && !atk.frozen && atk.sleep === 0 && !atk.type.includes("Electric") && Math.random() < 0.3) {
            atk.paralyzed = true;
            writeLog(`⚡ ${atkName} ficou paralisado pela Static de ${defName}!`);
            updateField();
        }
    }

    if (atk.item === "life-orb" && atk.hp > 0 && atk.ability !== "Magic Guard" && atk.ability !== "Sheer Force") {
        atk.hp = Math.max(0, atk.hp - (atk.maxHp * 0.1));
        writeLog(`${atkName} perdeu um pouco de energia pelo Life Orb.`);
        updateField();
    }

    await new Promise((r) => setTimeout(r, 800));

    if (def.hp === 0) {
        if (atk.hp > 0 && atk.ability === "Moxie") {
            atk.atk *= 1.5;
            writeLog(`O Moxie de ${atkName} ativou! Seu Ataque aumentou!`);
            updateField();
        }
        if (atk.hp > 0 && atk.ability === "Beast Boost") {
            atk.atk *= 1.5;
            writeLog(`O Beast Boost de ${atkName} aumentou seu Ataque!`);
            updateField();
        }
        handleFaint(defIsPlayer, defSlot);
        if (atk.hp === 0) handleFaint(isP, atkSlot);
        return;
    }

    if (atk.hp === 0) {
        handleFaint(isP, atkSlot);
        return;
    }

    if ((move.n === "U-turn" || move.n === "Volt Switch") && atk.hp > 0) {
        const aliveBench = isP
            ? playerTeam.filter((x, i) => x.hp > 0 && i !== pIdx && i !== pIdx2)
            : enemyTeam.filter((x, i) => x.hp > 0 && i !== eIdx && i !== eIdx2);

        if (aliveBench.length > 0) {
            writeLog(`${atkName} recuou após o ataque!`);
            if (isP) {
                forceSwitch = true;
                forceSwitchSlot = atkSlot;
                if (isDoubleBattle) doubleActionWasPivot = true;
                toggleSwitchMenu(true);
                return;
            } else {
                const nextIdx = enemyTeam.findIndex((x, i) => x.hp > 0 && i !== eIdx && i !== eIdx2);
                if (atkSlot === 1) eIdx2 = nextIdx;
                else eIdx = nextIdx;
                const newE = enemyTeam[nextIdx];
                writeLog(`${enemyMaster.name} enviou ${newE.name}!`);
                updateField();
                checkEntryAbilities(newE, def, false, atkSlot);
                updateField();
                return;
            }
        }
    }
}

async function enemyAttack() {
    if (isTurnProcessing) return;
    isTurnProcessing = true;

    try {
        const p = playerTeam[pIdx];
        const e = enemyTeam[eIdx];
        if (!p || !e || p.hp <= 0 || e.hp <= 0) return;

        maybeEnemyTerastallize(e);
        const validEMoves = getValidAIMoves(e);
        const eMove = validEMoves[Math.floor(Math.random() * validEMoves.length)];
        const ePriority = getMovePriority(e, eMove);
        e.plannedMove = eMove;
        e.hasActedThisTurn = false;
        e.protect = false;
        e.kingsShield = false;
        e.flinch = false;
        p.flinch = false;
        await attack(e, p, eMove, false, ePriority, 0, 0);
        if (playerTeam[pIdx] && playerTeam[pIdx].hp > 0 && enemyTeam[eIdx] && enemyTeam[eIdx].hp > 0 && !forceSwitch) {
            applyEndOfTurnEffects();
            if (playerTeam[pIdx].hp <= 0) handleFaint(true, 0);
            if (enemyTeam[eIdx] && enemyTeam[eIdx].hp <= 0 && playerTeam.some((x) => x.hp > 0)) handleFaint(false, 0);
            if (!forceSwitch && playerTeam[pIdx].hp > 0 && enemyTeam[eIdx] && enemyTeam[eIdx].hp > 0) {
                renderMoves();
            }
        }
    } finally {
        isTurnProcessing = false;
    }
}

// ============================================================================
// [11] DESMAIO DE POKÉMON, FIM DE BATALHA E LOG DE COMBATE
// ============================================================================
function handleFaint(isP, slot = 0) {
    if (isP) {
        const faintedIdx = slot === 1 ? pIdx2 : pIdx;
        const faintedP = playerTeam[faintedIdx];
        if (!faintedP || faintedP._faintProcessed) return;
        faintedP._faintProcessed = true;

        const faintedName = faintedP.illusionDisguise ? faintedP.illusionDisguise.name : faintedP.name;
        faintedP.illusionDisguise = null;
        writeLog(`Seu ${faintedName} desmaiou!`);

        const nextAliveBenchIdx = playerTeam.findIndex((x, i) => x.hp > 0 && i !== pIdx && i !== pIdx2);
        const anyPlayerAlive = playerTeam.some((x) => x.hp > 0);

        if (nextAliveBenchIdx !== -1) {
            forceSwitch = true;
            forceSwitchSlot = slot;
            forceSwitchNeedsEnemyTurn = false;
            toggleSwitchMenu(true);
        } else if (!anyPlayerAlive) {
            endBattle(false);
        } else {
            if (slot === 1) pIdx2 = -1;
            else if (isDoubleBattle && pIdx2 !== -1 && playerTeam[pIdx2] && playerTeam[pIdx2].hp > 0) {
                pIdx = pIdx2;
                pIdx2 = -1;
            }
            updateField();
        }
    } else {
        const faintedIdx = slot === 1 ? eIdx2 : eIdx;
        const faintedE = enemyTeam[faintedIdx];
        if (!faintedE || faintedE._faintProcessed) return;
        faintedE._faintProcessed = true;

        const faintedEName = faintedE.illusionDisguise ? faintedE.illusionDisguise.name : faintedE.name;
        faintedE.illusionDisguise = null;
        writeLog(`${faintedEName} adversário desmaiou!`);

        const nextEnemyIdx = enemyTeam.findIndex((x, i) => x.hp > 0 && i !== eIdx && i !== eIdx2);
        const anyEnemyAlive = enemyTeam.some((x) => x.hp > 0);

        if (nextEnemyIdx !== -1) {
            if (slot === 1) eIdx2 = nextEnemyIdx;
            else eIdx = nextEnemyIdx;

            const newE = enemyTeam[nextEnemyIdx];
            const announceName = newE.illusionDisguise ? newE.illusionDisguise.name : newE.name;
            writeLog(`${enemyMaster.name} enviou ${announceName}!`);
            updateField();
            const pRef = getFirstAlivePlayer();
            if (pRef) checkEntryAbilities(newE, pRef, false, slot);
            updateField();
        } else if (!anyEnemyAlive) {
            endBattle(true);
        } else {
            if (slot === 1) eIdx2 = -1;
            else if (isDoubleBattle && eIdx2 !== -1 && enemyTeam[eIdx2] && enemyTeam[eIdx2].hp > 0) {
                eIdx = eIdx2;
                eIdx2 = -1;
            }
            updateField();
        }
    }
}

function endBattle(win) {
    forceSwitch = false;
    pendingDoubleQueue = [];
    const movePanel = document.getElementById("move-panel");
    const switchPanel = document.getElementById("switch-panel");
    const targetBar = document.getElementById("double-target-bar");
    const banner = document.getElementById("end-banner");
    if (movePanel) movePanel.style.display = "none";
    if (switchPanel) switchPanel.style.display = "none";
    if (targetBar) targetBar.style.display = "none";

    // Lógica do Modo Torre de Batalha
    if (isTowerMode) {
        if (win) {
            writeLog(`🏆 Vitória no Andar ${towerFloor} da Torre de Batalha!`);
            playerTeam.forEach((pk) => {
                const base = POKEDEX.find((x) => x.name === pk.name);
                if (base) {
                    pk.atk = base.atk;
                    pk.def = base.def;
                    pk.spa = base.spa;
                    pk.spd = base.spd;
                    pk.spe = base.spe;
                    pk.type = [...base.type];
                }
                pk.isTerastallized = false;
                pk.choiceLockedMove = null;
                pk.poison = false;
                pk.badlyPoisoned = false;
                pk.toxicCounter = 1;
                pk.burn = false;
                pk.paralyzed = false;
                pk.frozen = false;
                pk.sleep = 0;
                pk.drowsy = 0;
                pk.taunt = 0;
                pk.encore = 0;
                pk.flinch = false;
                pk.leechSeeded = false;
                pk.paradoxBoost = null;
                pk.unburdenActive = false;
                pk.illusionDisguise = null;
                pk.helpingHandBoost = false;
                pk.ragePowderActive = false;
                pk.firstTurn = true;
                pk._faintProcessed = false;
                if (pk.hp > 0) {
                    pk.hp = Math.min(pk.maxHp, pk.hp + Math.floor(pk.maxHp * 0.5));
                }
            });
            writeLog(`💖 Seus Pokémon ativos recuperaram 50% do HP e curaram status para o próximo andar!`);
            towerFloor++;
            showBattleResultOverlay(
                `🏆 ANDAR ${towerFloor - 1} CONCLUÍDO!`,
                `Seus Pokémon ativos recuperaram 50% do HP e curaram status. Pronto para o Andar ${towerFloor}?`,
                "#fbbf24",
                `⚔️ Avançar para o Andar ${towerFloor}`,
                () => generateTowerOpponent()
            );
            return;
        } else {
            BgMusic.setMode("menu");
            const finalFloor = towerFloor;
            isTowerMode = false;
            writeLog(`💀 Fim de jogo na Torre de Batalha! Você chegou até o Andar ${finalFloor}.`);
            showBattleResultOverlay(
                "💀 DERROTA NA TORRE",
                `Você chegou até o Andar ${finalFloor} da Torre de Batalha!`,
                "#ef4444",
                "🏠 Voltar ao Início",
                () => returnToMenu()
            );
            return;
        }
    }

    // Lógica do Modo Boss Rush
    if (isBossRushMode) {
        if (win) {
            if (bossRushIndex < BOSS_RUSH_ORDER.length - 1) {
                writeLog(`🏆 Você derrotou ${enemyMaster.name} no Boss Rush!`);
                setTimeout(() => showBossRushBonusModal(), 700);
                return;
            } else {
                BgMusic.setMode("menu");
                isBossRushMode = false;
                writeLog(`👑 LENDÁRIO! Você derrotou todos os 5 Campeões do Boss Rush!`);
                showBattleResultOverlay(
                    "👑 CAMPEÃO DO BOSS RUSH!",
                    "Você derrotou Lance, Steven, Cynthia, Red e Volo em sequência!",
                    "#fbbf24",
                    "🏠 Voltar ao Início",
                    () => returnToMenu()
                );
                return;
            }
        } else {
            BgMusic.setMode("menu");
            const defeatedCount = bossRushIndex;
            isBossRushMode = false;
            writeLog(`💀 Derrota no Boss Rush contra ${enemyMaster.name} (${defeatedCount}/${BOSS_RUSH_ORDER.length} vitórias).`);
            showBattleResultOverlay(
                "💀 DERROTA NO BOSS RUSH",
                `Você caiu diante de ${enemyMaster.name} (${defeatedCount}/${BOSS_RUSH_ORDER.length} vitórias).`,
                "#ef4444",
                "🏠 Voltar ao Início",
                () => returnToMenu()
            );
            return;
        }
    }

    // Lógica do Modo Battle Factory
    if (isFactoryMode) {
        if (win) {
            writeLog(`🏆 Vitória na Rodada ${factoryRound} da Battle Factory!`);
            setTimeout(() => showFactoryDraftModal(), 700);
            return;
        } else {
            BgMusic.setMode("menu");
            const finalRound = factoryRound;
            isFactoryMode = false;
            writeLog(`💀 Fim da jornada na Battle Factory na Rodada ${finalRound}.`);
            showBattleResultOverlay(
                "💀 FIM DA BATTLE FACTORY",
                `Sua sequência terminou na Rodada ${finalRound}.`,
                "#ef4444",
                "🏠 Voltar ao Início",
                () => returnToMenu()
            );
            return;
        }
    }

    // Lógica Padrão (Batalha contra Boss / Mestre)
    BgMusic.setMode("menu");
    const bossName = enemyMaster ? enemyMaster.name : "o adversário";
    if (banner) {
        banner.style.display = "block";
        banner.innerHTML = win
            ? `<h2 style="color:var(--green); margin:0 0 8px 0; font-size:20px;">🏆 VITÓRIA!</h2><p style="margin:0 0 12px 0; font-size:13px;">Você derrotou ${bossName}!</p><button class="btn btn-primary" style="width:100%;" onclick="returnToMenu()">🏠 Voltar ao Início</button>`
            : `<h2 style="color:var(--red); margin:0 0 8px 0; font-size:20px;">💀 DERROTA!</h2><p style="margin:0 0 12px 0; font-size:13px;">Todos os seus Pokémon desmaiaram contra ${bossName}...</p><button class="btn btn-primary" style="width:100%;" onclick="returnToMenu()">🏠 Voltar ao Início</button>`;
    }

    showBattleResultOverlay(
        win ? "🏆 VITÓRIA!" : "💀 DERROTA!",
        win ? `Você derrotou ${bossName}!` : `Todos os seus Pokémon desmaiaram contra ${bossName}...`,
        win ? "#10b981" : "#ef4444",
        "🏠 Voltar ao Início",
        () => returnToMenu()
    );
}

function writeLog(t) {
    const l = document.getElementById("log");
    if (!l) return;
    l.innerHTML += `<div>> ${t}</div>`;
    l.scrollTop = l.scrollHeight;
}

init();
