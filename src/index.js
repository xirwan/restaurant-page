import "./styles.css";
import { createHomeCard } from "./home";
import { createMenuCard } from "./menu";
import { createAboutCard } from "./about";

const contentContainer = document.querySelector("#content");
const homeButton = document.querySelector("#home");
const menuButton = document.querySelector("#menu");
const aboutButton = document.querySelector("#about");

contentContainer.appendChild(createHomeCard());

homeButton.addEventListener("click", () => {
  contentContainer.innerHTML = "";
  menuButton.classList.remove("active");
  aboutButton.classList.remove("active");
  homeButton.classList.add("active");
  contentContainer.appendChild(createHomeCard());
});

menuButton.addEventListener("click", () => {
  contentContainer.innerHTML = "";
  homeButton.classList.remove("active");
  aboutButton.classList.remove("active");
  menuButton.classList.add("active");
  contentContainer.appendChild(createMenuCard());
});

aboutButton.addEventListener("click", () => {
  contentContainer.innerHTML = "";
  homeButton.classList.remove("active");
  menuButton.classList.remove("active");
  aboutButton.classList.add("active");
  contentContainer.appendChild(createAboutCard());
});
