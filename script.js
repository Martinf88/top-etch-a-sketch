const sketchPad = document.querySelector("#sketch-pad");
const pixelSizeBtn = document.querySelector(".pixel-size-btn");
const resetBtn = document.querySelector(".reset-btn");

const initPixels = 16;

const generatePixels = (size) => {
  const pixelSize = size * size;

  for (let i = 0; i < pixelSize; i++) {
    let pixel = document.createElement("div");
    pixel.className = "pixel";

    /* Sets width of each pixel to width of container divided by desired number of pixels in a row */
    pixel.style.flexBasis = `${100 / size}%`;

    pixel.addEventListener("mouseover", () => {
      pixel.style.backgroundColor = "hsl(0, 0%, 20%)";
    });

    sketchPad.appendChild(pixel);
  }

  return pixelSize;
};

generatePixels(initPixels);

pixelSizeBtn.addEventListener("click", () => {
  let input = prompt("Enter a number between 1-100");
  let newPixelSize = Math.floor(input);
  if (isNaN(newPixelSize)) {
    return alert("Invalid entry, try again!");
  } else if (newPixelSize < 1) {
    newPixelSize = 1;
  } else if (newPixelSize > 100) {
    newPixelSize = 100;
  }
  sketchPad.innerHTML = "";
  generatePixels(newPixelSize);
});

//Add click event on reset-btn
// set sketchPad.innerHTML to ''

resetBtn.addEventListener("click", () => {
  sketchPad.innerHTML = "";
  generatePixels(initPixels);
});
