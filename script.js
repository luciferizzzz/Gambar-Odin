const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resizeBtn");
const resetBtn = document.querySelector("#resetBtn");

function createGrid(size) {

    container.innerHTML = "";

    container.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${size}, 1fr)`;

    const totalSquares = size * size;

    for(let i = 0; i < totalSquares; i++){

        const square = document.createElement("div");

        square.classList.add("square");

        square.addEventListener("mouseenter", () => {

            square.style.backgroundColor = "black";

        });

        container.appendChild(square);

    }

};

resizeBtn.addEventListener("click", () => {

    let size = prompt("Masukkan ukuran grid (1 - 100)");

    size = Number(size);

    if(isNaN(size)){
        return;
    }

    if(size < 1 || size > 100){
        alert("Masukkan angka 1 sampai 100");
        return;
    }

    createGrid(size);

});

resizeBtn.addEventListener("click", () => {

    let size = prompt("Masukkan ukuran grid (1 - 100)");

    size = Number(size);

    if(isNaN(size)){
        return;
    }

    if(size < 1 || size > 100){
        alert("Masukkan angka 1 sampai 100");
        return;
    }

    createGrid(size);

});

resetBtn.addEventListener("click", resetGrid);

function resetGrid() {
    const squares = document.querySelectorAll(".square");

    squares.forEach((square) => {
        square.style.backgroundColor = "";
    });
}