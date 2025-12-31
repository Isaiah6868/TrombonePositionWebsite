const notes = [
  { note: "E2", preferred: 7, alternates: [] },
  { note: "F2", preferred: 6, alternates: [1] },
  { note: "Gb2", preferred: 5, alternates: [] },
  { note: "G2", preferred: 4, alternates: [] },
  { note: "Ab2", preferred: 3, alternates: [] },
  { note: "A2", preferred: 2, alternates: [] },
  { note: "Bb2", preferred: 1, alternates: [] },
  { note: "B2", preferred: 7, alternates: [] },

  { note: "C3", preferred: 6, alternates: [] },
  { note: "Db3", preferred: 5, alternates: [] },
  { note: "D3", preferred: 4, alternates: [] },
  { note: "Eb3", preferred: 3, alternates: [] },
  { note: "E3", preferred: 2, alternates: [] },
  { note: "F3", preferred: 1, alternates: [6] },
  { note: "Gb3", preferred: 5, alternates: [] },
  { note: "G3", preferred: 4, alternates: [] },
  { note: "Ab3", preferred: 3, alternates: [] },
  { note: "A3", preferred: 2, alternates: [] },
  { note: "Bb3", preferred: 1, alternates: [] },
  { note: "B3", preferred: 4, alternates: [] },

  { note: "C4", preferred: 3, alternates: [6] },
  { note: "Db4", preferred: 2, alternates: [5] },
  { note: "D4", preferred: 1, alternates: [] },
  { note: "Eb4", preferred: 3, alternates: [] },
  { note: "E4", preferred: 2, alternates: [] },
  { note: "F4", preferred: 1, alternates: [] },
  { note: "Gb4", preferred: 3, alternates: [2, 5] },
  { note: "G4", preferred: 2, alternates: [1, 4] },
  { note: "Ab4", preferred: 3, alternates: [] },
  { note: "A4", preferred: 2, alternates: [] },
  { note: "Bb4", preferred: 1, alternates: [] },
  { note: "B4", preferred: 2, alternates: [] },

  { note: "C5", preferred: 1, alternates: [] }
];

// Vertical Y positions (bass clef)
const noteY = {
  E2: 210, F2: 200, Gb2: 190, G2: 190, Ab2: 180,
  A2: 180, Bb2: 170, B2: 170,
  C3: 160, Db3: 150, D3: 150, Eb3: 140,
  E3: 140, F3: 130, Gb3: 120, G3: 120,
  Ab3: 110, A3: 110, Bb3: 100, B3: 100,
  C4: 90, Db4: 80, D4: 80, Eb4: 70,
  E4: 70, F4: 60, Gb4: 50, G4: 50,
  Ab4: 40, A4: 40, Bb4: 30, B4: 30,
  C5: 20
};

const noteImage = document.getElementById("noteImage");
const buttonsDiv = document.getElementById("buttons");
const feedback = document.getElementById("feedback");

let current = Math.floor(Math.random() * notes.length);

// Create buttons 1–7
for (let i = 1; i <= 7; i++) {
  const btn = document.createElement("button");
  btn.textContent = i;
  btn.onclick = () => checkAnswer(i, btn);
  buttonsDiv.appendChild(btn);
}

function drawNote(noteName) {
  const y = noteY[noteName] + 20;
  const isFlat = noteName.includes("b");
  let ledgerLines = "";

let ledgerLines = "";

// Ledger lines ABOVE the staff
const ledgerYs = [110, 90, 70, 50, 30];

// Draw ledger lines if note is above middle C (C4 y = 90)
ledgerYs.forEach(ly => {
  if (y <= ly + 6) {
    ledgerLines += `<line x1="175" y1="${ly}" x2="225" y2="${ly}" stroke="black" stroke-width="2"/>`;
  }
});

// Low E2 ledger line
if (noteName === "E2") {
  ledgerLines += `<line x1="175" y1="210" x2="225" y2="210" stroke="black" stroke-width="2"/>`;
}

  noteImage.innerHTML = `
    <svg width="320" height="300" viewBox="0 0 320 300">
      <rect width="320" height="300" fill="white"/>

      ${[130,150,170,190,210].map(
        y => `<line x1="20" y1="${y}" x2="300" y2="${y}" stroke="black"/>`
      ).join("")}

      ${ledgerLines}

      <text x="35" y="190" font-size="60">𝄢</text>
      ${isFlat ? `<text x="155" y="${y+8}" font-size="34">♭</text>` : ""}
      <ellipse cx="200" cy="${y}" rx="13" ry="9" fill="black"/>
      <text x="160" y="265" font-size="22" text-anchor="middle" font-weight="bold">${noteName}</text>
    </svg>
  `;
}

function loadNote() {
  drawNote(notes[current].note);
  feedback.textContent = "";
}

function checkAnswer(position, btn) {
  const note = notes[current];

  if (position === note.preferred) {
    btn.style.background = "green";
    feedback.textContent = "Preferred position!";
  } else if (note.alternates.includes(position)) {
    btn.style.background = "gold";
    feedback.textContent = "Correct (alternate)";
  } else {
    btn.style.background = "red";
    feedback.textContent = "Incorrect";
  }

  setTimeout(() => {
    btn.style.background = "";
    current = Math.floor(Math.random() * notes.length);
    loadNote();
  }, 700);
}

loadNote();