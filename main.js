// Mobile menu
(() => {
  const nav = document.querySelector(".top");
  const btn = nav && nav.querySelector(".burger");
  if (!btn) return;
  const mq = matchMedia("(max-width: 640px)");

  const set = (open) => {
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
  };

  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.querySelectorAll("#menu a").forEach((a) =>
    a.addEventListener("click", () => set(false))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      set(false);
      btn.focus();
    }
  });
  mq.addEventListener("change", () => set(false));
})();

// Lightbox for project renders
(() => {
  const dlg = document.getElementById("lightbox");
  if (!dlg || !dlg.showModal) return;
  const triggers = [...document.querySelectorAll("[data-open]")].sort(
    (a, b) => a.dataset.open - b.dataset.open
  );
  const items = triggers.map((b) => {
    const img = b.querySelector("img");
    return { src: img.getAttribute("src"), alt: img.alt };
  });
  const big = dlg.querySelector("img");
  const cap = dlg.querySelector(".cap");
  let i = 0;

  const show = (n) => {
    i = (n + items.length) % items.length;
    big.src = items[i].src;
    big.alt = items[i].alt;
    cap.textContent = items[i].alt;
  };

  triggers.forEach((b) =>
    b.addEventListener("click", () => {
      show(+b.dataset.open);
      dlg.showModal();
    })
  );
  dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
  dlg.querySelector(".lb-prev").addEventListener("click", () => show(i - 1));
  dlg.querySelector(".lb-next").addEventListener("click", () => show(i + 1));
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
})();

// Cost calculator
(() => {
  const form = document.getElementById("calc");
  if (!form) return;
  const PACKS = {
    technical: { price: 400, weeksPer50: 3 },
    simple: { price: 400, weeksPer50: 3 },
    full: { price: 700, weeksPer50: 5 },
  };
  const sum = form.querySelector(".sum");
  const term = form.querySelector(".term");

  const weeksWord = (n) => {
    const d = n % 10, h = n % 100;
    if (d === 1 && h !== 11) return "тиждень";
    if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "тижні";
    return "тижнів";
  };

  const update = () => {
    const area = Math.max(0, Math.round(+form.area.value || 0));
    const p = PACKS[form.pack.value];
    if (!area) {
      sum.textContent = "—";
      term.textContent = "Вкажіть площу приміщення";
      return;
    }
    const weeks = Math.max(1, Math.round((area / 50) * p.weeksPer50));
    sum.textContent = (area * p.price).toLocaleString("uk-UA") + " грн";
    term.textContent = `близько ${weeks} ${weeksWord(weeks)} роботи`;
  };

  form.addEventListener("input", update);
  form.addEventListener("submit", (e) => e.preventDefault());

  document.querySelectorAll("[data-pack]").forEach((a) =>
    a.addEventListener("click", () => {
      const r = form.querySelector(`input[value="${a.dataset.pack}"]`);
      if (r) r.checked = true;
      update();
    })
  );

  update();
})();
