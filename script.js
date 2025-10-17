function createCharacter(inputname, inputclass){
    return{
        name: inputname,
        class: inputclass,
        description: "",
        skills:[],
        level: 1,
        equipment: {
            weapon: "Big A## Hammer",
            armor: "",
            items:[],
        },
    }
}


function addItem(character, item){
    character.equipment.items.push(item)
}

function aquireSkill(character, skill){
    character.skills.push(skill)
}

function levelUp(character){
    character.level += 1
}

function setDescription(character, desc){
    character.description = desc
}

const character = createCharacter("Gooper", "Counterer")
addItem(character, "Dynamite")

console.log(character)
levelUp(character)
addItem(character, "Flint and STEEL")
aquireSkill(character, "Kaboom")
setDescription(character, "A wild and crazy demolition expert.")