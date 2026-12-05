// Static, front-end-only prototype for Aethermind 2026 Round 1: screens switch on the URL hash
// and the officer desk walks through a fixed sample case. No backend, no database, no AI calls.

const screens = [...document.querySelectorAll(".screen")];
const links = [...document.querySelectorAll("nav a")];

function show() {
  const id = (location.hash || "#home").slice(1);
  const target = screens.find((s) => s.id === id) ? id : "home";
  screens.forEach((s) => s.classList.toggle("active", s.id === target));
  links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === `#${target}`));
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", show);
show();

// Officer desk: 1 deed photo → 2 fields read → 3 rule checks → 4 approved
function step(n) {
  [1, 2, 3, 4].forEach((i) => document.getElementById(`p${i}`).classList.toggle("hidden", i !== n));
  document.querySelectorAll("#deskSteps li").forEach((li) => li.classList.toggle("on", Number(li.dataset.s) <= n));
  if (n === 2) {
    const fields = document.getElementById("fields");
    const reading = document.getElementById("reading");
    fields.classList.add("hidden");
    document.getElementById("toChecks").classList.add("hidden");
    reading.classList.remove("hidden");
    setTimeout(() => {
      reading.classList.add("hidden");
      fields.classList.remove("hidden");
      document.getElementById("toChecks").classList.remove("hidden");
    }, 1200); // a pause standing in for the reading, so the flow is easy to follow
  }
  if (n === 3) {
    document.getElementById("confirm").checked = false;
    document.getElementById("approve").disabled = true;
  }
}
document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => step(Number(b.dataset.go))));
document.getElementById("confirm").addEventListener("change", (e) => {
  document.getElementById("approve").disabled = !e.target.checked;
});

document.getElementById("complain").addEventListener("click", () => {
  document.getElementById("complained").classList.remove("hidden");
});
document.getElementById("mic").addEventListener("click", () => {
  document.getElementById("talk").classList.remove("hidden");
});
