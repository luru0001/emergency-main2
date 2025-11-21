// === FLUE-ANSIGT OG TEKST ===

// Knapper
const buttons = document.querySelectorAll(".fly-buttons button");

// Flue ansigt
const faceImg = document.getElementById("flyFace");

// Højre tekstboks elementer
const titleBox = document.getElementById("infoTitle");
const textBox = document.getElementById("infoText");

let firstClick = true; // <- bruges til at fjerne startteksten

// Teksterne til hver knap
const flyTexts = {
  "img/sideeye.svg": {
    title: "Springer over i køen",
    text: `
Fluen står tålmodigt i kø udenfor klubben. Kulden bider, og de små vinger sitrer, mens musikken fra dansegulvet pulserer gennem døren. Den kan næsten mærke varmen og glæden, der venter indenfor.

Pludselig bevæger en gruppe  sig forbi og stiller sig foran. Fluen kigger op, irriteret og opgivende, og sender et skarpt side eye. Den har ventet længe og roligt, men nu føles natten tungere.

I køen findes en uskreven regel om respekt og tålmodighed. Når nogen vælger at springe over, forsvinder følelsen af fællesskab et øjeblik, og det gode humør falder som dug på en kold fluenat.
    `,
  },

  "img/suprised.svg": {
    title: "Bliver skubbet på dansegulvet",
    text: `
Fluen danser midt i lyset, omgivet af rytmer og glimtende skygger. Den bevæger sig forsigtigt mellem fødder og sko, nyder øjeblikket og følelsen af at være en del af festen. 

Pludselig rammer en skulder den med kraft, og alt drejer rundt. Musikken fortsætter, men for fluen bliver verden sløret og svimmel. Den forsøger at finde balancen igen, mens dansegulvet gynger under vingerne.
Et enkelt skub kan virke som ingenting, men for fluen føles det som et jordskælv. 

Høflighed på dansegulvet handler om rytme, plads og respekt. Kun dér kan festen fortsætte uden at nogen mister fodfæstet.
    `,
  },

  "img/sad.svg": {
    title: "Vennerne går uden at sige farvel",
    text: `
Fluen danser stadig, mens lyset fra diskokuglen flimrer som små stjerner. Rundt omkring begynder folk at forlade klubben. Stemmer forsvinder, musikken dæmpes en smule, og luften bliver tung af nat. 

Fluen vender sig om for at finde sine venner, men de er væk. Ingen vink, ingen ord, ingen afslutning.
En stille tomhed breder sig, hvor glæden før summede. Det, der var fællesskab, føles pludselig som stilhed. Selv på et overfyldt dansegulv kan man mærke ensomhed.

At sige farvel er måske en lille ting, men for fluen betyder det alt. Det er den sidste dans, den sidste gestus, der holder natten varm.
    `,
  },

  "img/glad.svg": {
    title: "Sådan gør du fluen glad",
    text: `
Fluen elsker, når stemningen summer af respekt, rytme og rummelighed. Den summer lykkeligt, når folk smiler til hinanden på dansegulvet, giver plads, og siger undskyld, hvis de rammer nogen i farten. Den danser ekstra vildt, når nogen lader andre komme til i baren, eller hjælper en ven, der har mistet balancen.

For fluen handler en god nat ikke om vilde moves eller dyre drinks, men om gode vibes. Hver gang du handler høfligt, spreder du lidt mere buzz i klubben. Og så letter fluen med et smil på vingerne.
    `,
  },
};

// === EVENT LISTENER ===

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const newFace = button.getAttribute("data-face");

    // Skift ansigt
    faceImg.src = newFace;

    // Skift tekst
    const content = flyTexts[newFace];
    titleBox.textContent = content.title;
    textBox.textContent = content.text;

    // Fjern startteksten efter første klik
    if (firstClick) {
      firstClick = false;
    }
  });
});
