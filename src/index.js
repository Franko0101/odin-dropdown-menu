import "./styles.css";
import { greeting } from "./template.js";
//import image from "./image.png";

console.log(greeting);

const moreButton = document.querySelector("button");
const moreList = document.querySelector("ul");

moreButton.addEventListener("click", () => {
  moreList.toggleAttribute("hidden");
});
