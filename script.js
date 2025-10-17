function createCharacter(inputname, inputclass){
    return{
        name: inputname,
        class: inputclass,
        level: 1
        equipment: {
            weapon: "Big A## Hammer",
            armor: "",
            items:[]
        },
    }
}


function addItem(character, item){
    
}

const character = createCharacter("Gooper", "Counterer")

console.log(character)