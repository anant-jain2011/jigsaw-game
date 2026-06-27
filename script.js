const imgInp = document.querySelector(".img-input");
const imgCont = document.querySelector(".input-cont");
const cropperBox = document.querySelector(".cropper");
const cropBtn = document.querySelector(".crop-btn");
const displayImg = document.querySelector(".display-img");
const puzzleBar = document.querySelector(".puzzle-bar");

let cropper;
const pcs = [4, 9, 16, 25, 36, 49, 64, 81, 100];

imgCont.onclick = () => imgInp.click();

imgInp.onchange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = ({ target }) => {
    imgCont.style.display = "none";
    cropperBox.style.display = "flex";

    displayImg.src = target.result;

    displayImg.onload = () => {
      if (cropper) cropper.destroy();

      cropper = new Cropper(displayImg, {
        aspectRatio: 1,
        viewMode: 1,
        dragMode: "move",
        autoCropArea: 1,
        movable: true,
        zoomable: true,
        scalable: false,
        rotatable: false,
        cropBoxResizable: false,
        cropBoxMovable: false,
        background: false,
      });
    };
  };

  reader.readAsDataURL(file);
};

cropBtn.onclick = () => {
  cropperBox.style.display = "none";
  puzzleBar.style.display = "flex";

  const canvas = cropper.getCroppedCanvas({
    width: 2000,
    height: 2000,
  });

  const dataURL = canvas.toDataURL("image/png");
  puzzleImg.src = dataURL;
  localStorage.setItem("img", dataURL);
  localStorage.setItem("pieces", 36);
};

pcCounter.oninput = (e) => {
  pcCount.innerText = "Pieces: " + pcs[e.target.value - 1];

  grid.style.gridTemplateColumns = `repeat(${Math.sqrt(pcs[e.target.value - 1])}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${Math.sqrt(pcs[e.target.value - 1])}, 1fr)`;

  localStorage.setItem("pieces", pcs[e.target.value - 1]);
};

play.onclick = () => {
  window.location.pathname = "/game";
}