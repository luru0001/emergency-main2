// --- FORMULAR/REGISTRER JAVASCRIPT --- //

// Finder den med id "webform" altså selve formularen
const form = document.querySelector("#webform");

// Finder der hvor opsummeringen skal være (id "summary-output")
const summary = document.querySelector("#summary-output");

// denne finder alle de fluebens bokse inde i klassen "checkboxes"
const checkboxes = document.querySelectorAll(
  ".checkboxes input[type='checkbox']"
);

// denne her samler og finder alle de felter som man skal skrive infor i
const inputs = {
  name: document.querySelector("#name"),
  email: document.querySelector("#email"),
  phone: document.querySelector("#phone"),
  address: document.querySelector("#address"),
  other: document.querySelector("#other"),
};

// Denne her gør at man kan indsende formularen
// funktionen handleSubmit er ....
form.addEventListener("submit", handleSubmit);

// --- her er funktion når ting bliver indsendt --- //

//afsender af formularen (altså når trykker indsend)
function handleSubmit(e) {
  e.preventDefault(); // denne her stopper standard-handlingen, det vil sige a siden ikke genindlæses ikke
  resetErrors(); // denne fjerner fejlmarkeringer som er blevet ændre til rigtigt

  const valid = validateForm(); // denne her er den der tjekker om alt er rigigt udfyldt

  if (!valid) return; // hvis det ikke er rigtigt udfyldt så gør denne funktion at man ikke kommer vider

  showSummary(); // hvis alt er skrevet rigtigt ind så kommer alt infoen i opsermeringen
  form.reset(); // denne her nulstiller formularen når man indsender noget rigitigt
}

// denne her fjerner tidligere ting i felterne hvis det var skrevet forkert
function resetErrors() {
  // går igennem det ting man har skrevet og fjerner class "error"
  Object.values(inputs).forEach((el) => el.classList.remove("error"));
}

// tjekker om den er udfyldt rigtigt
function validateForm() {
  let valid = true; // denne gør så inden man har tastet noget forkert antager den at alt er rigtigt (altså der ikke er røde felter endu)

  // --- denne tjekker navne boksen ---
  if (inputs.name.value.trim() === "") {
    // Hvis navnefeltet er tomt
    markError(inputs.name); // Markér feltet som fejl
    valid = false; // Formularen er ikke gyldig
  }

  // ---  denne tjekker emiail boksen ---
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simpelt mønster for gyldig e-mail
  if (!emailPattern.test(inputs.email.value.trim())) {
    // Hvis e-mail ikke matcher mønsteret
    markError(inputs.email); // Markér fejl
    valid = false;
  }

  // ---  denne tjekker nummer boksen ---
  const phonePattern = /^\d{8}$/; // Tjekker at der er præcis 8 cifre
  if (!phonePattern.test(inputs.phone.value.trim())) {
    markError(inputs.phone);
    valid = false;
  }

  // ---  denne tjekker adresse boksen ---
  if (inputs.address.value.trim() === "") {
    // Må ikke være tom
    markError(inputs.address);
    valid = false;
  }

  // ---  denne tjekker flueben/aftjek boksene og andet boks ---
  const checked = Array.from(checkboxes).filter((cb) => cb.checked); // den finde de fluebens bokse som er aftjekket
  if (checked.length === 0 && inputs.other.value.trim() === "") {
    // hvis der ikk er sat flueben i nogle bokse eller skrevet noget i andet siger denne at der er en fejl
    alert("Vælg mindst én oplevelse eller skriv i 'Andet'.");
    valid = false;
  }

  // denne viser at det er "true" hvis alt er rigtigt sandt ind og kan så gå videre og "false" hvis det ikke er rigtigt
  return valid;
}

// denne tilføjer rød kant i en boks hvis der er fejl
function markError(el) {
  el.classList.add("error"); // finder class "error"
}

// denne her viser opsummering af det man har skrevet ind af (i højre boks)
function showSummary() {
  //denne finder fluebensboksene som er sat flueben ved
  const checked = Array.from(checkboxes).filter((cb) => cb.checked);

  // laver de trykkede fluebenbokse til en liste
  const checkedList = checked.map((c) => `<li>${c.value}</li>`).join("");

  // hvis man skriver noget i andet kommer den hen i listen
  const otherText = inputs.other.value.trim()
    ? `<li><strong>Andet:</strong> ${inputs.other.value}</li>`
    : "";

  // fjerner den “tom-stil”, som boksen har i starten, så den ser rigtig ud, når opsummeringen bliver vist.
  summary.classList.remove("placeholder");

  // denne sætter indholdet ind opsummeringsboksen så man kan se sine svar
  summary.innerHTML = `
    <p><strong>Navn:</strong> ${inputs.name.value}</p>
    <p><strong>Email:</strong> ${inputs.email.value}</p>
    <p><strong>Telefon:</strong> ${inputs.phone.value}</p>
    <p><strong>Adresse:</strong> ${inputs.address.value}</p>
    <p><strong>Hvad ødelægger en bytur for dig?</strong></p>
    <ul>
      ${checkedList}
      ${otherText}
    </ul>
  `;
}
