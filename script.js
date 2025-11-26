const sketchPad = document.querySelector("#sketch-pad");

const initPixels = 16;

const generatePixels = (size) => {
  const pixelSize = size * size;

  for (let i = 0; i < pixelSize; i++) {
    console.log(i);

    let pixel = document.createElement("div");
    pixel.innerHTML = "!";
    pixel.className = "pixel";

    sketchPad.appendChild(pixel);
  }

  return pixelSize;
};

console.log(generatePixels(initPixels));
