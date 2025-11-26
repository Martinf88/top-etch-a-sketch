const sketchPad = document.querySelector("#sketch-pad");
const pixelSizeBtn = document.querySelector(".pixel-size-btn");
const resetBtn = document.querySelector(".reset-btn");
const randomClrsBtn = document.querySelector(".random-colors-btn");
const defaultClrBtn = document.querySelector(".default-color-btn");

const initPixels = 16;
const defaultColor = "hsl(0, 0%, 20%)";

const generatePixels = (size) => {
  const pixelSize = size * size;

  for (let i = 0; i < pixelSize; i++) {
    let pixel = document.createElement("div");
    pixel.className = "pixel";

    /* Sets width of each pixel to width of container divided by desired number of pixels in a row */
    pixel.style.flexBasis = `${100 / size}%`;

    pixel.addEventListener("mouseover", () => {
      pixel.style.backgroundColor = defaultColor;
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

resetBtn.addEventListener("click", () => {
  sketchPad.innerHTML = "";
  generatePixels(initPixels);
});

const generatesRandomRgb = () => {
  let red = Math.floor(Math.random() * 256);
  let green = Math.floor(Math.random() * 256);
  let blue = Math.floor(Math.random() * 256);
  let rgbColor = "";

  rgbColor = "rgb(" + red + "," + green + "," + blue + ")";
  return rgbColor;
};

randomClrsBtn.addEventListener("click", () => {
  const pixels = document.querySelectorAll(".pixel");

  pixels.forEach((pixel) => {
    pixel.addEventListener("mouseover", () => {
      pixel.style.backgroundColor = generatesRandomRgb();
    });
  });
});

defaultClrBtn.addEventListener("click", () => {
  const pixels = document.querySelectorAll(".pixel");

  pixels.forEach((pixel) => {
    pixel.addEventListener("mouseover", () => {
      pixel.style.backgroundColor = defaultColor;
    });
  });
});
