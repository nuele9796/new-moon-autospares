
// New Moon Auto Spares WhatsApp contacts
// Update these numbers whenever your business contacts change.

const WHATSAPP_CONTACTS = {
  zimbabwe1: "263778198964",
  zimbabwe2: "263782516248",
  nigeria: "2349019293192"
};

// Automatically display the current year.
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Allow customers to select their preferred WhatsApp contact.
const form = document.getElementById("enquiry-form");

if (form) {
  const contactLabel = document.createElement("label");
  contactLabel.className = "contact-choice";
  contactLabel.textContent = "Choose WhatsApp contact";

  const contactSelect = document.createElement("select");
  contactSelect.name = "whatsapp-contact";
  contactSelect.required = true;

  const contacts = [
    {
      value: "zimbabwe1",
      text: "Zimbabwe - Contact 1 (+263 778 198 964)"
    },
    {
      value: "zimbabwe2",
      text: "Zimbabwe - Contact 2 (+263 782 516 248)"
    },
    {
      value: "nigeria",
      text: "Nigeria (+234 901 929 3192)"
    }
  ];

  contacts.forEach((contact) => {
    const option = document.createElement("option");
    option.value = contact.value;
    option.textContent = contact.text;
    contactSelect.appendChild(option);
  });

  contactLabel.appendChild(contactSelect);

  const submitButton = form.querySelector(
    'button[type="submit"], input[type="submit"]'
  );

  if (submitButton) {
    form.insertBefore(contactLabel, submitButton);
  } else {
    form.appendChild(contactLabel);
  }
}

// Clicking a vehicle brand fills in the enquiry form.
document.querySelectorAll(".brand-card").forEach((card) => {
  card.addEventListener("click", () => {
    const brand = card.dataset.brand;
    const brandSelect = document.querySelector('select[name="brand"]');

    if (brandSelect) {
      brandSelect.value = brand;
    }
  });
});

// Prepare and open the customer's WhatsApp enquiry.
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const selectedContact = formData.get("whatsapp-contact");
    const phoneNumber = WHATSAPP_CONTACTS[selectedContact];

    if (!phoneNumber) {
      alert("Please choose a valid WhatsApp contact.");
      return;
    }

    const message = [
      "Hello New Moon Auto Spares, I would like to enquire about a part.",
      `Name: ${formData.get("name")}`,
      `Vehicle: ${formData.get("brand")} ${formData.get("vehicle")}`,
      `Part needed: ${formData.get("part")}`,
      `Location: ${formData.get("location")}`
    ].join("\n");

    const url =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  });
}
