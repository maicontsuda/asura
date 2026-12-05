/* Contador de visitas do site Asura (envia para o app local via túnel). */
(function () {
  try {
    var send = function () {
      try {
        fetch("https://desktop-35km21a.tailfa6226.ts.net/api/visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: location.pathname, ref: document.referrer || "" }),
          keepalive: true
        }).catch(function () {});
      } catch (e) {}
    };
    if (document.readyState === "complete") send();
    else window.addEventListener("load", send);
  } catch (e) {}
})();
