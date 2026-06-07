
const container = document.querySelector(".container");
const allButtons = document.querySelectorAll("button");

const getRandomColor = ()=>{
    const letters = "0123456789ABCDEF";

    let color = "#";

    for(let i = 0; i < 6; i++){
        color += letters[Math.floor(Math.random()*16)]
    }
    
    return color;

};

console.log(getRandomColor());



const drawGrid = (number) =>{

    container.innerHTML = '';
    
    const rows = Math.sqrt(number);
    const rowSize = 100 / rows;

    for(let i = 0; i<number; i++){
        const box = document.createElement("div");
        box.classList.add("box");
        box.style.width = `${rowSize}%`;
        box.style.height = `${rowSize}%`;

        box.addEventListener("mouseenter", ()=>{
            box.style.backgroundColor = getRandomColor();
        });

        container.append(box);
    }

};

allButtons.forEach(button => {
    button.addEventListener("click", ()=>{
        if(button.id == "erase"){
            const allBoxes = document.querySelectorAll(".box");
            
            allBoxes.forEach(box => {
                box.classList.remove("colored");
                box.style.backgroundColor = "";
            });
            
        }else if(button.id =="size"){
            const gridSize = window.prompt("ENTER GRID SIZE(square numbers)");
            console.log(gridSize)
            drawGrid(gridSize);
        }

    });
});


let gridSize = window.prompt("ENTER GRID SIZE (e.g., 16, 64, 100, 2025):");


if (gridSize === '' || gridSize === null) {
    gridSize = 16;
} else {
    gridSize = parseInt(gridSize);
}

if (Math.sqrt(gridSize) % 1 !== 0) {
    window.alert("NOT A SQUARE NUMBER!");
    gridSize = 16; 
}

if (isNaN(gridSize)) {
    gridSize = 16; 
}

drawGrid(gridSize);


