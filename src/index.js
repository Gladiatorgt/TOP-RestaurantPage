import { renderHome } from "./pages/home";
import { renderMenu } from "./pages/menu";
import { renderContact } from "./pages/contact";
import { openReservationModal } from "./components/modal";
import "./styles.css";

// Initial load
renderHome();

// Navigation Buttons
const homeBtn = document.querySelector(".homeBtn");
const menuBtn = document.querySelector(".menuBtn");
const contactBtn = document.querySelector(".contactBtn");
const reserveTableBtn = document.querySelector(".reserveTableBtn");

homeBtn.addEventListener("click", () => renderHome());
menuBtn.addEventListener("click", () => renderMenu());
contactBtn.addEventListener("click", () => renderContact());

// Reserve Table Modal
if (reserveTableBtn) {
  reserveTableBtn.addEventListener("click", () => openReservationModal());
}
