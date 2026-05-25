const matches = [
  { type: "Singles Match", a: "LTAhiran", b: "Tunzuu", title: "Men’s World" },
  { type: "Tag Team Match", a: "Project Fairy", aSub: "Fairytale & Project 2501", b: "Team Vakant", title: "Women’s Tag" },
  { type: "Hardcore Match", a: "Open Challenge", b: "Tunzuu", title: "Men’s Midcard" }
];
const roster = ["LTAhiran", "Tunzuu", "Razienne", "Fairytale", "Project 2501"];
const titles = [
  ["Men’s World", "LTAhiran"],
  ["Men’s Midcard", "Tunzuu"],
  ["Men’s Tag", "VACANT"],
  ["Women’s World", "Razienne"],
  ["Women’s Tag", "Project Fairy"]
];

function render() {
  document.getElementById("match-list").innerHTML = matches.map((m) => `
    <div class="card">
      <div><span class="badge title">TITELMATCH</span>${m.title}</div>
      <h3>${m.a} vs ${m.b}</h3>
      ${m.aSub ? `<p>${m.aSub}</p>` : ""}
      <small>${m.type}</small>
    </div>
  `).join("");

  document.getElementById("roster-list").innerHTML = roster.map((name) => `<div class="card">${name}</div>`).join("");
  document.getElementById("title-list").innerHTML = titles.map(([name, holder]) => `
    <div class="card">
      <h3>${name}</h3>
      <p>${holder === "VACANT" ? `<span class="badge vacant">VACANT</span>` : holder}</p>
    </div>
  `).join("");
}

function previewCard() {
  const eventName = document.getElementById("eventName").value;
  const matchType = document.getElementById("matchType").value;
  const sideA = document.getElementById("sideA").value;
  const sideB = document.getElementById("sideB").value;
  const title = document.getElementById("titleMatch").value;
  document.getElementById("preview").innerHTML = `
    <h3>Vorschau: ${eventName}</h3>
    <p><strong>${sideA}</strong> vs <strong>${sideB}</strong></p>
    <p>${matchType}${title ? ` · <span class="badge title">${title}</span>` : ""}</p>
    <p>Wenn das passt: als final bestätigen (im echten Build dann DB-Speicherung).</p>
  `;
}

render();
window.previewCard = previewCard;
