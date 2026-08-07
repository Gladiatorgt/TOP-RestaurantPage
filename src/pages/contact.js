import { crel, apnd } from "../utils/dom";

export function renderContact() {
  const content = document.getElementById("content");
  content.innerHTML = "";

  const contactSection = crel("section", "contact-section");

  // Header
  const header = crel("div", "contact-header");
  const subTitle = crel("p", "contact-subtitle", "Get in Touch");
  const title = crel("h1", "contact-title", "Visit Aangan");
  const desc = crel(
    "p",
    "contact-desc",
    "Whether reserving a private dining experience or inquiring about our heirloom menu, we welcome your arrival.",
  );
  apnd(header, subTitle, title, desc);

  // Main Container (Grid: Info Cards + Form)
  const grid = crel("div", "contact-grid");

  // Left Column: Details Cards
  const detailsCol = crel("div", "contact-details");

  // Card 1: Hours
  const hoursCard = crel("div", "info-card");
  const hoursIcon = crel("div", "info-icon", "🕒");
  const hoursTitle = crel("h3", "info-title", "Hours of Operation");
  const hoursText1 = crel("p", "info-text", "Monday – Thursday: 12:00 PM – 10:30 PM");
  const hoursText2 = crel("p", "info-text", "Friday – Sunday: 12:00 PM – 11:30 PM");
  apnd(hoursCard, hoursIcon, hoursTitle, hoursText1, hoursText2);

  // Card 2: Location
  const locCard = crel("div", "info-card");
  const locIcon = crel("div", "info-icon", "📍");
  const locTitle = crel("h3", "info-title", "Location");
  const locText1 = crel("p", "info-text", "42 Heritage Boulevard, Connaught Place");
  const locText2 = crel("p", "info-text", "New Delhi, Delhi 110001");
  apnd(locCard, locIcon, locTitle, locText1, locText2);

  // Card 3: Contact & Inquiries
  const phoneCard = crel("div", "info-card");
  const phoneIcon = crel("div", "info-icon", "📞");
  const phoneTitle = crel("h3", "info-title", "Direct Inquiries");
  const phoneText1 = crel("p", "info-text", "+91 98765 43210 / +91 (011) 2345-6789");
  const phoneText2 = crel("p", "info-text", "reservations@aangan-dining.in");
  apnd(phoneCard, phoneIcon, phoneTitle, phoneText1, phoneText2);

  apnd(detailsCol, hoursCard, locCard, phoneCard);

  // Right Column: Interactive Contact Form
  const formCol = crel("div", "contact-form-container");
  const formHeading = crel("h2", "form-heading", "Send Us a Message");

  const form = crel("form", "contact-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const alertBox = crel(
      "div",
      "form-success-msg",
      "Dhanyavaad! Our hospitality team will respond to your inquiry shortly.",
    );
    form.replaceWith(alertBox);
  });

  const nameGroup = crel("div", "form-group");
  const nameLabel = crel("label", "form-label", "Full Name");
  const nameInput = crel("input", "form-input", "", {
    type: "text",
    placeholder: "e.g., Aarav Sharma",
    required: "true",
  });
  apnd(nameGroup, nameLabel, nameInput);

  const emailGroup = crel("div", "form-group");
  const emailLabel = crel("label", "form-label", "Email Address");
  const emailInput = crel("input", "form-input", "", {
    type: "email",
    placeholder: "aarav@example.com",
    required: "true",
  });
  apnd(emailGroup, emailLabel, emailInput);

  const msgGroup = crel("div", "form-group");
  const msgLabel = crel("label", "form-label", "Message / Special Request");
  const msgInput = crel("textarea", "form-textarea", "", {
    rows: "4",
    placeholder: "Tell us about your event or dietary preferences...",
    required: "true",
  });
  apnd(msgGroup, msgLabel, msgInput);

  const submitBtn = crel("button", "contact-submit-btn", "Send Message", {
    type: "submit",
  });

  apnd(form, nameGroup, emailGroup, msgGroup, submitBtn);
  apnd(formCol, formHeading, form);

  apnd(grid, detailsCol, formCol);
  apnd(contactSection, header, grid);
  apnd(content, contactSection);
}
