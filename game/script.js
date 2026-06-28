const row = document.getElementById("row");
const status = document.getElementById("status");
const shuffleBtn = document.getElementById("shuffleBtn");
const resetBtn = document.getElementById("resetBtn");
const l = +localStorage.getItem("pieces");
const pic = localStorage.getItem("img");
const board = document.getElementById("puzzleBoard");
const tutorialModal = document.getElementById("tutorialModal");
const sg = document.getElementById("startGame");
let ad = new Audio("/game/c.mp3");
const isMobile =
  window.matchMedia("(pointer: coarse)").matches ||
  "ontouchstart" in window ||
  navigator.maxTouchPoints > 0;

window.onload = () => {
  board.style.gridTemplateColumns = `repeat(${Math.sqrt(l)}, 1fr)`;
  board.style.gridTemplateRows = `repeat(${Math.sqrt(l)}, 1fr)`;

  if (!localStorage.getItem("tutorialSeen")) {
    tutorialModal.classList.add("show");
  }
};

const forMobile = (tile) => {
  let clone = null;
  let startX = 0;
  let startY = 0;

  tile.addEventListener("pointerdown", (e) => {
    if (!wi || tile.classList.contains("done")) return;

    e.preventDefault();

    startX = e.clientX;
    startY = e.clientY;

    clone = tile.cloneNode(true);

    clone.style.position = "fixed";
    clone.style.left = `${startX}px`;
    clone.style.top = `${startY}px`;
    clone.style.width = `${tile.offsetWidth}px`;
    clone.style.height = `${tile.offsetHeight}px`;
    clone.style.margin = "0";
    clone.style.pointerEvents = "none";
    clone.style.zIndex = "9999";
    clone.style.transform = "translate(-50%, -50%)";
    clone.style.opacity = ".9";

    document.body.appendChild(clone);

    const move = (ev) => {
      clone.style.left = `${ev.clientX}px`;
      clone.style.top = `${ev.clientY}px`;
    };

    const up = (ev) => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);

      clone.remove();

      const target = document
        .elementFromPoint(ev.clientX, ev.clientY)
        ?.closest(".bp");

      if (target && !target.id) {
        target.innerHTML = tile.firstElementChild.outerHTML;

        tile.remove();

        target.id = "b" + tile.id.slice(1);

        if (
          [...target.parentNode.children].indexOf(target) ==
          +tile.id.slice(1) - 1
        ) {
          target.classList.add("done");
          target.style.animation = "celeb2 .5s ease-in";

          const d = document.createElement("div");
          d.className = "d";
          target.appendChild(d);
        }

        checkSolved();
      }
    };

    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
  });
};

const getPiece = (i) => ({
  id: i + 1,
  x: (parseInt(i % Math.sqrt(l)) * 100) / Math.sqrt(l),
  y: (parseInt(i / Math.sqrt(l)) * 100) / Math.sqrt(l),
});

const pieces = Array.from({ length: l }, (_, i) => getPiece(i));
let currentOrder = [];

function createPiece(piece, wi) {
  const tile = document.createElement("div");

  // if (isMobile) {
  //   forMobile(tile);
  // } else {
    tile.addEventListener("dragstart", (event) => {
      if (tile.classList.contains("done") || !tile.childElementCount)
        event.preventDefault();
      tile.classList.add("dragging");
      const ghost = document.createElement("div");
      ghost.textContent = "🧩";
      ghost.style.cssText = `
    background: none;
    color: white;
    font-size: 100px;
    border-radius: 4px;
    position: absolute;
    top: -1000px; /* Hide it off-screen from the user */
  `;

      // 2. Append to DOM so the browser can render and capture it
      document.body.appendChild(ghost);

      // 3. Set it as the drag image (centered on the cursor)
      // if (!wi)
      const img = new Image();
      img.src = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

      event.dataTransfer.setDragImage(
        ghost,
        ghost.offsetWidth / 2,
        ghost.offsetHeight / 2,
      );
      event.dataTransfer.setData("text/plain", tile.id);
      event.dataTransfer.effectAllowed = "move";
      // tile.style.cursor = "grab";
    });

    tile.addEventListener("dragend", () => {
      tile.classList.remove("dragging");
    });
  // }
  tile.draggable = true;

  if (wi) {
    const img = document.createElement("img");
    tile.dataset.id = piece.id;
    tile.dataset.index = piece.id;
    tile.id = "p" + piece.id;
    img.src = pic;
    img.style.width = Math.sqrt(l) * 100 + "%";
    img.style.height = Math.sqrt(l) * 100 + "%";
    img.style.transform = `translate(${-piece.x}%, ${-piece.y}%)`;
    tile.className = "piece";
    tile.appendChild(img);
  } else {
    tile.className = "bp";

    tile.ondblclick = () => {
      if (tile.id && !tile.classList.contains("done")) {
        const first = tile.firstElementChild.getBoundingClientRect();

        console.log(+tile.id.slice(1));

        let np = createPiece(getPiece(+tile.id.slice(1) - 1), true);

        tile.firstElementChild.remove();
        row.appendChild(np);

        const last = np.firstElementChild.getBoundingClientRect();

        // const dy = first.top - last.top;
        // const dx = first.left - last.left;

        // tile.style.transition = "none";
        // tile.style.transform = `translate(${dx}px, ${dy}px)`;

        // tile.offsetWidth;

        // tile.style.transition = "transform .3s ease";
        // tile.style.transform = "translate(0,0)";

        tile.id = "";
      }
    };

    tile.addEventListener("dragover", (event) => {
      event.preventDefault();
      console.log("yoo");
    });

    tile.addEventListener("drop", (event) => {
      if (tile.id) return;
      event.preventDefault();

      const sourceId = event.dataTransfer.getData("text/plain");

      tile.innerHTML =
        document.getElementById(sourceId).firstElementChild.outerHTML;

      if (sourceId[0] == "b") {
        document.getElementById(sourceId).firstElementChild.remove();
        document.getElementById(sourceId).id = "";
      } else document.getElementById(sourceId).remove();

      tile.id = "b" + sourceId.slice(1);

      if (
        [...tile.parentNode.children].indexOf(tile) ==
        +sourceId.slice(1) - 1
      ) {
        tile.classList.add("done");
        tile.style.animation = "celeb2 0.5s ease-in";
        let d = document.createElement("div");
        d.classList.add("d");
        tile.append(d);
      }

      checkSolved();
    });
  }

  return tile;
}

function renderBoard(order) {
  row.innerHTML = "";
  board.innerHTML = "";
  order.forEach((piece) => {
    row.appendChild(createPiece(piece, true));
    board.appendChild(createPiece(piece));
  });
}

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function checkSolved(order) {
  const solved = [...board.children].every((piece, index) =>
    piece.classList.contains("done"),
  );
  if (solved) {
    ad.play();
    board.style.animation = "celeb 1s ease-in";
  }
}

function resetGame() {
  currentOrder = [...pieces];
  renderBoard(currentOrder);
}

function shuffleGame() {
  currentOrder = shuffleArray(pieces);
  renderBoard(currentOrder);
}

resetBtn.addEventListener("click", () => {
  resetGame();
  shuffleGame();
});

resetBtn.click();

sg.onclick = () => {
  tutorialModal.classList.remove("show");
  localStorage.setItem("tutorialSeen", "true");
};
