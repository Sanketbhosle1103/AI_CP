var elements = [
  "H",
  "O",
  "Na",
  "N",
  "C",
  "Ca",
  "Cl",
  "He",
  "Ne",
  "Ar",
  "Rn",
  "Kr",
];
var board = [];
var rows = 9;
var columns = 9;
var score = 0;

var board = new Array(rows);
for (let i = 0; i < rows; i++) {
  board[i] = new Array(columns);
}
var currTile;
var otherTile;

window.onload = function () {
  startGame();
  document.getElementById("score").textContent = score;
};

function randomElement() {
  return elements[Math.floor(Math.random() * elements.length)];
}

function startGame() {
  let boardElement = document.getElementById("board");
  boardElement.style.width = `calc(var(--tile-size) * ${columns})`;
  boardElement.style.height = `calc(var(--tile-size) * ${rows})`;
  for (let r = 0; r < rows; r++) {
    let row = [];
    for (let c = 0; c < columns; c++) {
      let tile = document.createElement("img");
      tile.id = r.toString() + "-" + c.toString();
      tile.src = "./images/" + randomElement() + ".png";
      tile.addEventListener("click", clickTile);
      document.getElementById("board").append(tile);
      board[r][c] = tile;
    }
  }
  console.log(board);
}

let firstClickedTile = null;

function clickTile() {
  if (firstClickedTile === null) {
    firstClickedTile = this;
  } else {
    if (areAdjacent(firstClickedTile, this)) {
      swapTiles(firstClickedTile, this);
      checkCrush();
    }
    firstClickedTile = null;
  }
}

function fallingTiles() {
  for (let c = 0; c < columns; c++) {
    let currentTile = board[rows - 1][c];
    if (
      currentTile.src.includes("He") ||
      currentTile.src.includes("Ne") ||
      currentTile.src.includes("Ar") ||
      currentTile.src.includes("Kr") ||
      currentTile.src.includes("Rn")
    ) {
      currentTile.src = "./images/star.png";
    }
  }
  let delay = 100;
  for (let c = 0; c < columns; c++) {
    for (let r = rows - 1; r >= 0; r--) {
      let currentTile = board[r][c];
      if (currentTile.src.includes("star")) {
        setTimeout(() => {
          for (let temp = r; temp > 0; temp--) {
            swapTiles(board[temp - 1][c], board[temp][c]);
          }
        }, delay * (rows - 1 - r));
      }
    }
  }

  setTimeout(() => {
    for (let c = 0; c < columns; c++) {
      for (let r = rows - 1; r >= 0; r--) {
        let currentTile = board[r][c];
        if (currentTile.src.includes("star")) {
          setTimeout(() => {
            currentTile.src = "./images/" + randomElement() + ".png";
          }, delay * (rows - 1 - r));
        }
      }
    }
  }, delay * rows);
}

let molecules = {
  H2O: ["H", "O", "H"],
  CO2: ["C", "O", "O"],
  CaCl2: ["Ca", "Cl", "Cl"],
  CH3: ["C", "H", "H", "H"],
  N2: ["N", "N"],
  O2: ["O", "O"],
  H2: ["H", "H"],
  Cl2: ["Cl", "Cl"],
  NaCl: ["Na", "Cl"],
  HCl: ["H", "Cl"],
};

function checkCrush() {
  score--;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      let currentTile = board[r][c];
      dfs(currentTile);
    }
  }
  document.getElementById("score").textContent = score;
  if (score < 0) {
    gameOver();
    return;
  }
  fallingTiles();
}

function gameOver() {
  alert("Game Over! Your score is less than 0.");
  score = 0;
}

function dfs(currentTile) {
  let tileId = currentTile.id;
  let [r, c] = tileId.split("-").map(Number);

  for (let molecule in molecules) {
    let elements = molecules[molecule];

    if (currentTile.src.includes(elements[0])) {
      let temp = r;

      for (let i = 0; i < elements.length; i++) {
        if (temp > 0 && board[temp][c].src.includes(elements[i])) {
          temp = temp - 1;
          if (i == elements.length - 1) {
            temp = r;
            score += elements.length - 1;
            for (let j = 0; j < elements.length; j++) {
              board[temp][c].src = "./images/star.png";
              temp--;
            }
          }
        } else {
          break;
        }
      }
      temp = r;
      for (let i = 0; i < elements.length; i++) {
        if (temp < rows - 1 && board[temp + 1][c].src.includes(elements[i])) {
          temp = temp + 1;
          if (i == elements.length - 1) {
            score += elements.length - 1;
            temp = r;
            for (let j = 0; j < elements.length; j++) {
              board[temp][c].src = "./images/star.png";
              temp++;
            }
          }
        } else {
          break;
        }
      }
      temp = c;
      for (let i = 0; i < elements.length; i++) {
        if (temp > 0 && board[r][temp].src.includes(elements[i])) {
          temp = temp - 1;
          if (i == elements.length - 1) {
            score += elements.length - 1;
            temp = c;
            for (let j = 0; j < elements.length; j++) {
              board[r][temp].src = "./images/star.png";
              temp--;
            }
          }
        } else {
          break;
        }
      }
      temp = c;
      for (let i = 0; i < elements.length; i++) {
        if (temp < columns - 1 && board[r][temp].src.includes(elements[i])) {
          temp = temp + 1;
          if (i == elements.length - 1) {
            score += elements.length - 1;
            temp = c;
            for (let j = 0; j < elements.length; j++) {
              board[r][temp].src = "./images/star.png";
              temp++;
            }
          }
        } else {
          break;
        }
      }
    }
  }
}

function randomizeTiles(tiles) {
  tiles.forEach((tile) => {
    tile.src = "./images/" + randomElement() + ".png";
  });
}

function areAdjacent(tile1, tile2) {
  let [r1, c1] = tile1.id.split("-").map(Number);
  let [r2, c2] = tile2.id.split("-").map(Number);
  return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
}

function getElementFromSrc(src) {
  return src.split("/").pop().split(".")[0];
}

function swapTiles(tile1, tile2) {
  tile1.classList.add("tile-animation");
  tile2.classList.add("tile-animation");
  console.log(
    "Swapped " +
      getElementFromSrc(tile1.src) +
      " & " +
      getElementFromSrc(tile2.src)
  );

  let tempSrc = tile1.src;
  tile1.src = tile2.src;
  tile2.src = tempSrc;

  setTimeout(() => {
    tile1.classList.remove("tile-animation");
    tile2.classList.remove("tile-animation");
  }, 300);
}
