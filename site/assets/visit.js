(function () {
  try {
    var dia = new Date().toISOString().slice(0, 10);
    var p = location.pathname || "/";
    var eh3d = p.indexOf("3d") !== -1;
    var base = "https://abacus.jasoncameron.dev/hit/asura-site/";
    try { fetch(base + "visitas-" + dia, { keepalive: true }).catch(function () {}); } catch (e) {}
    if (eh3d) { try { fetch(base + "3d-" + dia, { keepalive: true }).catch(function () {}); } catch (e) {} }
    try {
      fetch("https://desktop-35km21a.tailfa6226.ts.net/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: p, ref: document.referrer || "" }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  } catch (e) {}
})();
