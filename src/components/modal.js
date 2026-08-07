import { crel, apnd } from "../utils/dom";

export function setupReservationModal() {
  // Check if modal already exists in document
  if (document.getElementById("reservationModal")) return;

  const dialog = crel("dialog", "reservation-modal", "", {
    id: "reservationModal",
  });

  const modalContainer = crel("div", "modal-content");

  // Close Button
  const closeBtn = crel("button", "modal-close-btn", "✕", { type: "button" });
  closeBtn.addEventListener("click", () => dialog.close());

  // Modal Title
  const header = crel("div", "modal-header");
  const subTitle = crel("p", "modal-subtitle", "Table Reservation");
  const title = crel("h2", "modal-title", "Reserve Your Experience");
  apnd(header, subTitle, title);

  // Reservation Form
  const form = crel("form", "modal-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const successMsg = crel(
      "div",
      "modal-success",
      "✨ Dhanyavaad! Your table reservation at Aangan is confirmed. We look forward to hosting you.",
    );
    form.replaceWith(successMsg);

    setTimeout(() => {
      dialog.close();
      // Reset form view after closing
      setTimeout(() => successMsg.replaceWith(form), 400);
    }, 2500);
  });

  // Fields Row 1: Name & Phone
  const row1 = crel("div", "modal-form-row");
  const nameGroup = crel("div", "form-group");
  const nameLabel = crel("label", "form-label", "Full Name");
  const nameInput = crel("input", "form-input", "", {
    type: "text",
    placeholder: "Your Name",
    required: "true",
  });
  apnd(nameGroup, nameLabel, nameInput);

  const phoneGroup = crel("div", "form-group");
  const phoneLabel = crel("label", "form-label", "Phone Number");
  const phoneInput = crel("input", "form-input", "", {
    type: "tel",
    placeholder: "+91 98765 43210",
    required: "true",
  });
  apnd(phoneGroup, phoneLabel, phoneInput);
  apnd(row1, nameGroup, phoneGroup);

  // Fields Row 2: Guests & Date & Time
  const row2 = crel("div", "modal-form-row");
  const guestsGroup = crel("div", "form-group");
  const guestsLabel = crel("label", "form-label", "Guests");
  const guestsSelect = crel("select", "form-input");
  [1, 2, 3, 4, 5, 6, 7, 8].forEach((num) => {
    const opt = crel(
      "option",
      "",
      `${num} ${num === 1 ? "Guest" : "Guests"}`,
      { value: String(num) },
    );
    apnd(guestsSelect, opt);
  });
  apnd(guestsGroup, guestsLabel, guestsSelect);

  const dateGroup = crel("div", "form-group");
  const dateLabel = crel("label", "form-label", "Date");
  const dateInput = crel("input", "form-input", "", {
    type: "date",
    required: "true",
  });
  apnd(dateGroup, dateLabel, dateInput);

  const timeGroup = crel("div", "form-group");
  const timeLabel = crel("label", "form-label", "Time");
  const timeInput = crel("input", "form-input", "", {
    type: "time",
    required: "true",
  });
  apnd(timeGroup, timeLabel, timeInput);
  apnd(row2, guestsGroup, dateGroup, timeGroup);

  // Field: Special Request
  const noteGroup = crel("div", "form-group");
  const noteLabel = crel("label", "form-label", "Special Requests / Seating Preference");
  const noteInput = crel("textarea", "form-textarea", "", {
    rows: "3",
    placeholder: "Jain food options, anniversary, courtyard table...",
  });
  apnd(noteGroup, noteLabel, noteInput);

  const submitBtn = crel(
    "button",
    "modal-submit-btn",
    "Confirm Reservation",
    { type: "submit" },
  );

  apnd(form, row1, row2, noteGroup, submitBtn);
  apnd(modalContainer, closeBtn, header, form);
  apnd(dialog, modalContainer);

  document.body.append(dialog);

  // Close when clicking dialog backdrop
  dialog.addEventListener("click", (e) => {
    const rect = modalContainer.getBoundingClientRect();
    const isInModal =
      rect.top <= e.clientY &&
      e.clientY <= rect.bottom &&
      rect.left <= e.clientX &&
      e.clientX <= rect.right;
    if (!isInModal) {
      dialog.close();
    }
  });

  return dialog;
}

export function openReservationModal() {
  const dialog = setupReservationModal() || document.getElementById("reservationModal");
  dialog.showModal();
}
