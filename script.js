const container = document.getElementById('container');
const GRID_SIZE  = 960;   // ✅ matches CSS — single source of truth

function createGrid(size) {
    container.innerHTML = '';                   // clear old grid

    const squareSize = GRID_SIZE / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        square.style.width  = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // ✅ store darkening progress on each square
        square.dataset.interactions = 0;

        square.addEventListener('mouseover', handleHover);
        container.appendChild(square);
    }
}

function handleHover(e) {
    const square = e.target;

    // ✅ Extra credit 2 — track interactions for darkening
    let interactions = parseInt(square.dataset.interactions);

    if (interactions >= 10) return;   // already fully dark — stop

    interactions += 1;
    square.dataset.interactions = interactions;

    // ✅ Extra credit 1 — random RGB color
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    // ✅ Extra credit 2 — darken by 10% each interaction
    // opacity goes 0.1 → 0.2 → ... → 1.0 over 10 interactions
    const opacity = interactions / 10;

    square.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

function askGridSize() {
    const input = prompt("Enter number of squares per side (1 - 100):");

    if (input === null || input === "") {
        alert("Please enter a number!");
        return;
    }

    const size = parseInt(input);

    if (isNaN(size) || size < 1 || size > 100) {
        alert("Invalid! Please enter a number between 1 and 100.");
        return;
    }

    createGrid(size);
}
