function generateListHTML(colors) {
  return colors
    .map(
      (color) => `
        <li class="color-gen-scheme__color" data-hex="${color.hex.value}">
            <div class="color-gen-scheme__color-box" style="background-color:${color.hex.value};">
            </div>
            <p class="color-gen-scheme__color-hex">${color.hex.value}</p>
        </li>`
    )
    .join("\n");
}

export { generateListHTML };
