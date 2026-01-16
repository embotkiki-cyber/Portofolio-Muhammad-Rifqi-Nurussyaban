window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade-in");
});

document.addEventListener("click", function (e) {
  const link = e.target.closest("a");
  if (!link) return;

  const href = link.getAttribute("href");

  // abaikan link kosong / anchor
  if (!href || href.startsWith("#")) return;

  e.preventDefault();
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = href;
  }, 400);
});
