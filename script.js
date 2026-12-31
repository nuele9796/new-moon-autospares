// IMPORTANT: Replace this with your business WhatsApp number, including country code.
 // Zimbabwe country code is 263. Example format: 263771234567 (digits only).
const BUSINESS_WHATSAPP_NUMBER = "REPLACE_WITH_YOUR_NUMBER";

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".brand-card").forEach((card) => {
  card.addEventListener("click", () => {
    const brand = card.dataset.brand;
    const select = document.querySelector('select[name="brand"]');
    if (select) select.value = brand;
  });
});

document.getElementById("enquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (BUSINESS_WHATSAPP_NUMBER === "REPLACE_WITH_YOUR_NUMBER") {
    alert("The website owner needs to add the business WhatsApp number in script.js before enquiries can be sent.");
    return;
  }
  const form = new FormData(event.currentTarget);
  const message = [
    "Hello New Moon Auto Spares, I would like to enquire about a part.",
    `Name: ${form.get("name")}`,
    `Vehicle: ${form.get("brand")} ${form.get("vehicle")}`,
    `Part needed: ${form.get("part")}`,
    `Location: ${form.get("location")}`
  ].join("\n");
  const url = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
