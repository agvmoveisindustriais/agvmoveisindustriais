const form = document.querySelector("#quote-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const message = [
      "Olá, AGV! Gostaria de solicitar um orçamento.",
      "",
      `Nome: ${data.get("name") || "Não informado"}`,
      `Cidade: ${data.get("city") || "Não informada"}`,
      `Projeto: ${data.get("project") || "Não informado"}`,
      `Detalhes/medidas: ${data.get("details") || "Ainda não tenho"}`,
    ].join("\n");

    window.open(
      `https://wa.me/5541988695745?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  });
}

document.querySelectorAll(".mobile-nav a").forEach((link) => {
  link.addEventListener("click", () => link.closest("details")?.removeAttribute("open"));
});

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
