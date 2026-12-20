// 1. Light / Dark Theme Toggle
const btn = document.getElementById("themeToggle");
const cards = document.getElementById("card")
const saved = localStorage.getItem("theme");

if (saved === "dark") {
  document.body.classList.add("dark-mode");
  btn.textContent = "Switch to Light Mode";
}

btn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  const isDar = document.body.classList.toggle("dark-mod");
  const iDark = document.body.classList.toggle("dar-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  localStorage.setItem("theme", isDar ? "dark" : "light");
  localStorage.setItem("theme", iDark ? "dark" : "light");
  btn.textContent = isDark ? "Light Mode ☀️" : "Dark Mode 🌙";
});


// 2. Magnetic Hover Effect
document.querySelectorAll("[data-magnetic]").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0px, 0px)";
  });
});

// 3. Cursor Coordinate Ripple Effect
document.querySelectorAll("[data-ripple]").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const circle = document.createElement("span");
    const diameter = Math.max(this.clientWidth, this.clientHeight);
    const rect = this.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - diameter / 2}px`;
    circle.style.top = `${e.clientY - rect.top - diameter / 2}px`;
    circle.classList.add("ripple-circle");

    const existing = this.querySelector(".ripple-circle");
    if (existing) existing.remove();
    this.appendChild(circle);
  });
});

// 4. Native Code Modal & Clipboard Copy
const snippets = {
  magnetic: `<button class="btn-magnetic">Explore Component</button>\n/* Track mousemove offset and apply translate(x, y) */`,
  ripple: `<button class="btn-ripple">Click Me</button>\n/* Spawn a span at click coordinates with scale(4) keyframes */`,
  retro: `<button class="btn-retro">PRESS START</button>\n/* Combine box-shadow: 0 6px 0 and translateY(4px) on :active */`
};

const modal = document.getElementById("code-modal");
const codeOutput = document.getElementById("code-output");
const copyBtn = document.getElementById("copy-btn");

document.querySelectorAll(".copy-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const key = trigger.dataset.code;
    codeOutput.textContent = snippets[key];
    copyBtn.textContent = "Copy to Clipboard";
    modal.showModal();
  });
});

document.getElementById("close-modal").addEventListener("click", () => modal.close());

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(codeOutput.textContent);
  copyBtn.textContent = "Copied!";
});
