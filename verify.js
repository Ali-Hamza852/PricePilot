// Isolate the provider script from account credentials and extension APIs.
let started = false;
window.addEventListener("message", (e) => {
  if (
    started ||
    parent === window ||
    e.source !== parent ||
    e.data !== "pricepilot:verify"
  )
    return;
  if (
    e.origin !== location.origin &&
    !/^chrome-extension:\/\/[a-p]{32}$/.test(e.origin)
  )
    return;
  started = true;
  const send = (token) =>
    parent.postMessage({ type: "pricepilot:result", token }, e.origin);
  const script = document.createElement("script");
  script.src =
    "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  script.onerror = () => send(null);
  script.onload = () => {
    const container = document.getElementById("check");
    container.replaceChildren();
    try {
      window.turnstile.render(container, {
        sitekey: "0x4AAAAAAG5G_sFucm9ZMzHo",
        theme: "light",
        size: innerWidth < 300 ? "compact" : "normal",
        callback: send,
        "expired-callback": () => send(null),
        "error-callback": () => {
          send(null);
          return true;
        },
        "timeout-callback": () => send(null),
      });
    } catch {
      send(null);
    }
  };
  document.head.appendChild(script);
});
