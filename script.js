const container = document.querySelector('#container');
const generateButton = document.querySelector('#generate-grid');
let gridList;
let squareNumber = 16 * 16;
const maxSquareNumber = 100;

generateButton.addEventListener("mouseover", () => {
    generateButton.style.backgroundColor = '#80EF80';
    generateButton.style.color = 'white'
});

generateButton.addEventListener("mouseout", () => {
    generateButton.style.backgroundColor = 'white';
    generateButton.style.color = 'black';
});

generateButton.addEventListener("click", () => {
    let gridNumber = prompt("Please enter grid size under 100");

    if (gridNumber == null || gridNumber == "" || 
        !Number.isInteger(Number(gridNumber)) || 
        Number(gridNumber) <= 0)
        return;

    while (container.firstChild)
        container.removeChild(container.firstChild);

    console.log(`valid input from user: ${gridNumber}`);
    squareNumber = Number(gridNumber) * Number(gridNumber);
    createGrid();
});

function createGrid()
{
    container.style.cssText = `
        display: flex;
        flex-wrap: wrap;
        width: 960px;
        height: 960px;
        border: 1px solid #7e4eac;
        margin: 0 auto;
    `;

    for (let i = 0; i < squareNumber; i++)
    {
        let square = document.createElement("div");
        square.style.cssText = `
            width: calc(100% / ${Math.sqrt(squareNumber)});
            height: calc(100% / ${Math.sqrt(squareNumber)});
            border: 1px solid #7e4eac;
            box-sizing: border-box;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
        `
        square.addEventListener("mouseover", (event) => {
            square.style.backgroundColor = '#7e4eac';
        });

        square.addEventListener("mouseout", (event) => {
            square.style.backgroundColor = '#181818';
        });

        container.appendChild(square);
    }

    document.body.appendChild(container);
}

createGrid();