"use strict";
const address = "aneal@coffeebagcollective.com";
const form = document.querySelector("#design-form");
const select = document.querySelector("#design-date");
const controls = document.querySelector(".calendar-days");
const message = document.querySelector("#form-message");
for (const option of Array.from(select.options).slice(1)) {
  const b = document.createElement("button");
  b.type = "button";
  b.disabled = option.disabled;
  b.textContent = option.value.split(" ")[0];
  b.value = option.value;
  b.setAttribute("aria-label", option.textContent + " (example)");
  b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", () => { select.value = b.value; sync(); });
  controls.append(b);
}
function sync() {
  for (const b of controls.children) b.setAttribute("aria-pressed", String(b.value === select.value));
}
select.addEventListener("change", sync);
function validGroup(name, error) {
  const fields = [...form.querySelectorAll("input[name=" + name + "]")];
  const check = () => fields[0].setCustomValidity(fields.some(x => x.checked) ? "" : error);
  for (const field of fields) field.addEventListener("change", check);
  check();
}
validGroup("shape", "Choose at least one pouch shape.");
validGroup("size", "Choose at least one bag size.");
form.addEventListener("submit", event => {
  event.preventDefault();
  const f = new FormData(form);
  const company = f.get("company").trim();
  const site = f.get("website").trim();
  if (!company || !/^https?:\/\//i.test(site)) {
    message.textContent = "Add your company name and a website starting with https:// or http://.";
    return;
  }
  if (!select.value || select.selectedOptions[0].disabled) return;
  const body = [
    "Hi Aneal,", "", "I'd like to apply for a KangaPouch design slot.", "",
    "Company: " + company, "Website: " + site, "Email: " + f.get("email"),
    "Pouch shapes: " + f.getAll("shape").join(", "), "Sizes: " + f.getAll("size").join(", "),
    "Preferred date: " + select.value, "",
    "Please confirm whether the date is available."
  ].join("\r\n");
  message.textContent = "Your email is ready to open. Nothing has been sent yet.";
  window.location.href = "mailto:" + address + "?subject=" + encodeURIComponent("KangaPouch design slot application") + "&body=" + encodeURIComponent(body);
});
const still = "./art-cafe-top-slot.webp", animated = "./artwork-cafe-loop-v356.webp";
const motionButton = document.querySelector("#motion-toggle");
const image = document.querySelector("#hero-product");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
let paused = false;
function motion() {
  motionButton.hidden = reduced.matches;
  image.src = paused || reduced.matches ? still : animated;
  motionButton.textContent = paused ? "Play animation" : "Pause animation";
}
motionButton.addEventListener("click", () => { paused = !paused; motion(); });
reduced.addEventListener("change", motion);
motion();
