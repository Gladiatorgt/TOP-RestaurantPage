/*
plan:
clear the #content div
append this (dynamic dom generation)

<section class="hero">
        <div class="heroTxt">
          <div class="texts">
            <p class="heroTxt1">Great Food | Timeless cuisine</p>
            <p class="heroTxt2">
              legacy served, <br />
              with grandeur
            </p>
            <p class="heroTxt3">
              Crafted with heirloom recipes, seasonal ingredients and quiet
              hospitality. Every meal is prepared with patience, warmth and the
              traditions passed through generations.
            </p>
          </div>
        </div>
        <div class="heroImg">
          <img
            src="Aangan1.png"
            alt="Restaurant image"
          />
        </div>
      </section>
      <section class="signatureDishes"></section>
      <section class="philosophy"></section>
      <section class="ourStory"></section>

      above dom tree: 
      section
        |
    div(herotxt)   div(heroImg)
    |                       |
    div(texts)              img
    |
    p,p,p
*/

/*
// helper functions:

function crel(elementType) {
  return document.createElement(elementType);
}

function cls(element, className) {
  element.classList.add(className);
  return element;
}

function apnd(container, childToAppend) {
  return container.appendChild(childToAppend);
}

const content = document.getElementById("content");
//
// const sectionn = crel("section");
// cls(sectionn, "hero");
// apnd(content, sectionn); OR
apnd(content, cls(crel("section"), "hero"));
//
// BETTER: 💠💠 utils/dom.js 💠💠
*/

// import '../utils/dom' ❌
/*
it won't give you access to crel. ❌

Writing import '../utils/dom' is a side-effect import 
(commonly used for CSS files like import './styles.css'). 
It executes the file, but does not bring any exported 
functions/variables into your file scope.

If you write crel() in 

home.js
, JavaScript will throw: ReferenceError: crel is not defined

fix:
*/

import { crel, apnd } from "../utils/dom";

export function renderHome() {
  const content = document.getElementById("content");
  content.innerHTML = "";
  // const secs = crel("section", hero);
  // ❌ hero is treated as an undefined variable:

  const secs = crel("section", "hero");
  apnd(content, secs);

  const heroTxtDiv = crel("div", "heroTxt");
  const heroImg = crel("div", "heroImg");
  apnd(secs, heroTxtDiv, heroImg);

  const texts = crel("div", "texts");
  apnd(
    heroTxtDiv,
    apnd(
      texts,
      crel("p", "heroTxt1", "Great Food | Timeless cuisine"),
      crel(
        "p",
        "heroTxt2",
        `legacy served, <br />
      with grandeur`,
      ),
      crel(
        "p",
        "heroTxt3",
        "Crafted with heirloom recipes, seasonal ingredients and quiethospitality. Every meal is prepared with patience, warmth and the traditions passed through generations.",
      ),
    ),
  );

  //
  // apnd(heroImg, crel("img", "", "", "src", "Aangan1.png")); // ✅ works for single attribute
  // then
  // how to handle multiple attributes like in img, its src and alt attributes
  // it can be handles using the attributes as Objects

  apnd(
    heroImg,
    crel("img", "hero-img", "", {
      src: "https://raw.githubusercontent.com/RatneshGeetaTripathi/img-cdn/refs/heads/main/restaurant.png",
      alt: "restaurant image",
    }),
  );
}
