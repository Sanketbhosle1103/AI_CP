var elements = [
  "H",
  "O",
  "Na",
  "N",
  "C",
  "Ca",
  "S",
  "Br",
  "I",
  // "Mg",
  "Cl",
  "He",
  "Ne",
  "Ar",
  "Rn",
  "Kr",
];

let elementInfoMap = {
  H: {
    fullName: "Hydrogen",
    info: "Hydrogen is a chemical element with symbol H and atomic number 1.",
  },
  O: {
    fullName: "Oxygen",
    info: "Oxygen is a chemical element with symbol O and atomic number 8.",
  },
  Na: {
    fullName: "Sodium",
    info: "Sodium is a chemical element with symbol Na and atomic number 11.",
  },
  N: {
    fullName: "Nitrogen",
    info: "Nitrogen is a chemical element with symbol N and atomic number 7.",
  },
  C: {
    fullName: "Carbon",
    info: "Carbon is a chemical element with symbol C and atomic number 6.",
  },
  Ca: {
    fullName: "Calcium",
    info: "Calcium is a chemical element with symbol Ca and atomic number 20.",
  },
  S: {
    fullName: "Sulfur",
    info: "Sulfur is a chemical element with symbol S and atomic number 16.",
  },
  Br: {
    fullName: "Bromine",
    info: "Bromine is a chemical element with symbol Br and atomic number 35.",
  },
  I: {
    fullName: "Iodine",
    info: "Iodine is a chemical element with symbol I and atomic number 53.",
  },
  Cl: {
    fullName: "Chlorine",
    info: "Chlorine is a chemical element with symbol Cl and atomic number 17.",
  },
  He: {
    fullName: "Helium",
    info: "Helium is a chemical element with symbol He and atomic number 2.",
  },
  Ne: {
    fullName: "Neon",
    info: "Neon is a chemical element with symbol Ne and atomic number 10.",
  },
  Ar: {
    fullName: "Argon",
    info: "Argon is a chemical element with symbol Ar and atomic number 18.",
  },
  Rn: {
    fullName: "Radon",
    info: "Radon is a chemical element with symbol Rn and atomic number 86.",
  },
  Kr: {
    fullName: "Krypton",
    info: "Krypton is a chemical element with symbol Kr and atomic number 36.",
  },
};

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

let maxLimit = 7;

var elementLimits = {
  H: maxLimit,
  O: maxLimit,
  Na: maxLimit,
  N: maxLimit,
  C: maxLimit,
  Ca: maxLimit,
  S: maxLimit,
  Br: maxLimit,
  I: maxLimit,
  Mg: maxLimit,
  Cl: maxLimit,
  He: maxLimit,
  Ne: maxLimit,
  Ar: maxLimit,
  Rn: maxLimit,
  Kr: maxLimit,
};

function randomElement() {
  let randomIndex = Math.floor(Math.random() * elements.length);
  while (elementLimits[randomIndex] == 0) {
    randomIndex = Math.floor(Math.random() * elements.length);
  }
  elementLimits[randomIndex]--;
  return elements[randomIndex];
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
  // console.log(board);
}

let firstClickedTile = null;

function clickTile() {
  let clickedTile = this;
  if (firstClickedTile === null) {
    firstClickedTile = clickedTile;
  } else {
    if (areAdjacent(firstClickedTile, clickedTile)) {
      swapTiles(firstClickedTile, clickedTile);
      checkCrush();
    }
    firstClickedTile = null;
  }
  let selectedElement = getElementFromSrc(clickedTile.src);
  updateInfoBox(selectedElement);
}

function updateInfoBox(selectedElement) {
  let infoBox = document.getElementById("element-info");
  if (selectedElement !== "") {
    let elementInfo = elementInfoMap[selectedElement];
    if (elementInfo) {
      infoBox.innerHTML = `
        <p>Element: ${elementInfo.fullName}</p>
        <p>Info: ${elementInfo.info}</p>
      `;
    } else {
      infoBox.innerHTML = `
        <p>Element: ${selectedElement}</p>
        <p>No information available</p>
      `;
    }
  } else {
    infoBox.innerHTML = "";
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
  Br2: ["Br", "Br"],
  Cl2: ["Cl", "Cl"],
  NaCl: ["Na", "Cl"],
  HCl: ["H", "Cl"],
  MgCl2: ["Mg", "Cl", "Cl"],
  HBr: ["H", "Br"],
  MgOH2: ["Mg", "O", "H", "O", "H"],
  HI: ["H", "I"],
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
  window.location.href = "loser.html";
}

function dfs(currentTile) {
  let tileId = currentTile.id;
  let [r, c] = tileId.split("-").map(Number);

  for (let molecule in molecules) {
    let elements = molecules[molecule];

    if (currentTile.src.includes(elements[0])) {
      let temp = r;
      //up
      for (let i = 0; i < elements.length; i++) {
        if (temp > 0 && board[temp][c].src.includes(elements[i])) {
          temp = temp - 1;
          if (i == elements.length - 1) {
            temp = r;
            let arr = [];
            score += elements.length - 1;
            for (let j = 0; j < elements.length; j++) {
              if (
                elementLimits[
                  board[temp][c].src.split("/").pop().split(".")[0]
                ]++ < maxLimit
              ) {
                elementLimits[
                  board[temp][c].src.split("/").pop().split(".")[0]
                ]++;
              }
              arr.push(board[temp][c].src.split("/").pop().split(".")[0]);
              board[temp][c].src = "./images/star.png";
              temp--;
            }
            // for (let i = 0; i < arr.length; i++) {
            //   console.log(arr[i]);
            // }
            checkCompound(arr);
          }
        } else {
          break;
        }
      }
      temp = r;
      //down
      for (let i = 0; i < elements.length; i++) {
        if (temp < rows - 1 && board[temp][c].src.includes(elements[i])) {
          temp = temp + 1;
          if (i == elements.length - 1) {
            score += elements.length - 1;
            temp = r;
            let arr = [];
            for (let j = 0; j < elements.length; j++) {
              if (
                elementLimits[
                  board[temp][c].src.split("/").pop().split(".")[0]
                ]++ < maxLimit
              ) {
                elementLimits[
                  board[temp][c].src.split("/").pop().split(".")[0]
                ]++;
              }
              arr.push(board[temp][c].src.split("/").pop().split(".")[0]);
              board[temp][c].src = "./images/star.png";
              temp++;
            }
            // for (let i = 0; i < arr.length; i++) {
            //   console.log(arr[i]);
            // }
            checkCompound(arr);
          }
        } else {
          break;
        }
      }
      temp = c;
      //left
      for (let i = 0; i < elements.length; i++) {
        if (temp > 0 && board[r][temp].src.includes(elements[i])) {
          temp = temp - 1;

          if (i == elements.length - 1) {
            score += elements.length - 1;
            temp = c;
            let arr = [];
            for (let j = 0; j < elements.length; j++) {
              if (
                elementLimits[
                  board[temp][c].src.split("/").pop().split(".")[0]
                ]++ < maxLimit
              ) {
                elementLimits[
                  board[temp][c].src.split("/").pop().split(".")[0]
                ]++;
              }
              arr.push(board[temp][c].src.split("/").pop().split(".")[0]);

              board[r][temp].src = "./images/star.png";
              temp--;
            }
            // for (let i = 0; i < arr.length; i++) {
            //   console.log(arr[i]);
            // }
            checkCompound(arr);
          }
        } else {
          break;
        }
      }
      temp = c;
      //right
      for (let i = 0; i < elements.length; i++) {
        if (temp < columns - 1 && board[r][temp].src.includes(elements[i])) {
          temp = temp + 1;
          if (i == elements.length - 1) {
            score += elements.length - 1;
            temp = c;
            let arr = [];
            for (let j = 0; j < elements.length; j++) {
              if (
                elementLimits[
                  board[temp][c].src.split("/").pop().split(".")[0]
                ]++ < maxLimit
              ) {
                elementLimits[
                  board[temp][c].src.split("/").pop().split(".")[0]
                ]++;
              }
              arr.push(board[temp][c].src.split("/").pop().split(".")[0]);
              board[r][temp].src = "./images/star.png";
              temp++;
            }
            // for (let i = 0; i < arr.length; i++) {
            //   console.log(arr[i]);
            // }
            checkCompound(arr);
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

function checkCompound(arr) {
  var compounds = {
    HHO: {
      elements: ["H", "O", "H"],
      info: "Water is a transparent, tasteless, odorless, and nearly colorless chemical substance, which is the main constituent of Earth's streams, lakes, and oceans, and the fluids of most living organisms.",
    },
    COO: {
      elements: ["C", "O", "O"],
      info: "Carbon Dioxide is a colorless gas with a density about 60% higher than that of dry air. Carbon dioxide consists of a carbon atom covalently double bonded to two oxygen atoms.",
    },
    CACLCL: {
      elements: ["Ca", "Cl", "Cl"],
      info: "Calcium Chloride is an inorganic compound, a salt with the chemical formula CaCl2. It is a white colored crystalline solid at room temperature, and it is highly soluble in water.",
    },
    CHHH: {
      elements: ["C", "H", "H", "H"],
      info: "Methane is a chemical compound with the chemical formula CH4. It is a colorless, odorless gas, and the simplest alkane and the main component of natural gas.",
    },
    NN: {
      elements: ["N", "N"],
      info: "Nitrogen Gas is a diatomic molecule consisting of two nitrogen atoms. It is a colorless, odorless, and tasteless gas that makes up about 78% of the Earth's atmosphere.",
    },
    OO: {
      elements: ["O", "O"],
      info: "Oxygen Gas is a diatomic gas with the chemical formula O2. It is a colorless, odorless, and tasteless gas, the second-most abundant element in Earth's atmosphere.",
    },
    HH: {
      elements: ["H", "H"],
      info: "Hydrogen Gas is a diatomic gas with the chemical formula H2. It is the lightest element and the most abundant chemical substance in the universe.",
    },
    CLCL: {
      elements: ["Cl", "Cl"],
      info: "Chlorine Gas is a diatomic molecule consisting of two chlorine atoms. It is a yellow-green gas with a strong pungent odor, and it is a highly reactive element.",
    },
    NACL: {
      elements: ["Na", "Cl"],
      info: "Sodium Chloride, commonly known as salt, is an ionic compound with the chemical formula NaCl. It is a white crystalline solid that is essential for life in animals and humans.",
    },
    HCL: {
      elements: ["H", "Cl"],
      info: "Hydrochloric Acid is a strong, corrosive acid with a chemical formula HCl. It is a colorless solution of hydrogen chloride in water, and it is used in various industrial processes.",
    },
    MGClCL: {
      elements: ["Mg", "Cl", "Cl"],
      info: "Magnesium Chloride is a compound with the formula MgCl2. It is a white crystalline solid that is very soluble in water.",
    },
    HBR: {
      elements: ["H", "Br"],
      info: "Hydrogen Bromide is a diatomic molecule consisting of hydrogen and bromine. It is a colorless gas that forms white fumes in moist air.",
    },
    MGOHOH: {
      elements: ["Mg", "O", "H", "O", "H"],
      info: "Magnesium Hydroxide is an inorganic compound with the chemical formula Mg(OH)2. It is a white solid with low solubility in water.",
    },
    HI: {
      elements: ["H", "I"],
      info: "Hydrogen Iodide is a diatomic molecule consisting of hydrogen and iodine. It is a colorless gas and a strong reducing agent.",
    },
  };

  // Check if the swapped elements form a compound
  let str = arr.join("");
  let compoundInfo = compounds[str.toUpperCase()]; // Get the compound info

  if (compoundInfo) {
    // let compoundDiv = document.createElement("div");
    // compoundDiv.classList.add("compound-info");
    let swappedElementsDiv = document.getElementById("swapped-elements");
    swappedElementsDiv.innerHTML = `<strong>Compound formed:</strong> ${str}<br/><strong>Information:</strong> ${compoundInfo.info}`;
    // Scroll to the bottom of the swapped-elements div to show the latest compound info
    swappedElementsDiv.scrollTop = swappedElementsDiv.scrollHeight;
  }
}

let currentCompoundInfo = null; // Variable to store the current compound information

function swapTiles(tile1, tile2) {
  tile1.classList.add("tile-animation");
  tile2.classList.add("tile-animation");
  // console.log(
  //   "Swapped " +
  //     getElementFromSrc(tile1.src) +
  //     " & " +
  //     getElementFromSrc(tile2.src)
  // );

  let tempSrc = tile1.src;
  tile1.src = tile2.src;
  tile2.src = tempSrc;

  setTimeout(() => {
    tile1.classList.remove("tile-animation");
    tile2.classList.remove("tile-animation");
  }, 300);
}
