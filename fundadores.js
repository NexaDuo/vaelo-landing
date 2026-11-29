// Revela o contador e a barra de vagas de Fundador após confirmação da função founder-board
// e atualiza a lista de Fundadores. Se a busca falhar, o HTML permanece como está.
(function () {
  var URL = "https://ysbbyknhnusivprotutt.supabase.co/functions/v1/founder-board";
  var left = document.getElementById("lot-left");
  var count = document.getElementById("lot-count");
  var neutral = document.getElementById("lot-neutral");
  var total = document.getElementById("lot-total");
  var fill = document.querySelector(".lot-fill");
  var bar = document.querySelector(".lot-bar");
  var list = document.getElementById("founders-list");
  var section = document.getElementById("founders-section");
  if (!left || !fill || !bar) return;
  fetch(URL, { headers: { Accept: "application/json" } })
    .then(function (r) { if (!r.ok) throw new Error("status"); return r.json(); })
    .then(function (d) {
      if (!d || !Number.isInteger(d.sold) || !Number.isInteger(d.total) || d.total < 1) return;
      var sold = Math.max(0, Math.min(d.sold, d.total));
      left.textContent = String(d.total - sold);
      if (total) total.textContent = String(d.total);
      fill.style.width = Math.round((sold / d.total) * 100) + "%";
      bar.setAttribute("aria-label", sold + " de " + d.total + " vagas de Fundador preenchidas");
      if (count) count.hidden = false;
      if (bar) bar.hidden = false;
      if (neutral) neutral.hidden = true;
      if (sold >= d.total) {
        var buy = document.getElementById("buy-founder");
        if (buy) {
          buy.textContent = "Vagas esgotadas";
          buy.removeAttribute("href");
          buy.setAttribute("aria-disabled", "true");
          buy.style.opacity = ".55";
          buy.style.pointerEvents = "none";
        }
      }
      if (list && section && Array.isArray(d.names) && d.names.length) {
        d.names.slice(0, 100).forEach(function (n) {
          if (typeof n !== "string") return;
          var li = document.createElement("li");
          li.textContent = n;
          list.appendChild(li);
        });
        section.hidden = false;
      }
    })
    .catch(function () {});
})();
