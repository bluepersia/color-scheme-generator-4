import { generateListHTML } from "./utils.js";

export default function ColorGen(root) {
  const formEl = root.querySelector("[data-form]");
  const listEl = root.querySelector("[data-list]");

  formEl.addEventListener("submit", handleFormSubmit);
  listEl.addEventListener("click", handleListClick);

  function handleFormSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const hex = formData.get("color").slice(1);
    const mode = formData.get("mode");
    fetch(`https://www.thecolorapi.com/scheme?hex=${hex}&mode=${mode}`)
      .then((res) => res.json())
      .then((data) => renderColors(data.colors));
  }

  function handleListClick(e) {
    const item = e.target.closest("[data-hex]");

    navigator.clipboard.writeText(item.dataset.hex);
  }

  function renderColors(colors) {
    const html = generateListHTML(colors);
    listEl.innerHTML = html;
  }
}
