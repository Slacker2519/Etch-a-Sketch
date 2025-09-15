const container = document.querySelector('#container');
const squareNumber = 16 * 16;

function createGrid()
{
    container.style.cssText = `
        display: flex;
        flex-wrap: wrap;
        width: 640px;
        height: 640px;
        border: 1px solid #7e4eac;
        margin: 0 auto;
    `;

    for (let i = 0; i < squareNumber; i++)
    {
        let square = document.createElement("div");
        square.style.cssText = `
            width: calc(100% / 16);
            height: calc(100% / 16);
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