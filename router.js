// /go/<name> → the address saved for that name in links.json:
// "redirect" jumps there, "embed" shows it full page while the address bar stays on /go/<name>.
(async () => {
  const name = decodeURIComponent(location.pathname.replace(/^\/go\/?/, "").replace(/\/$/, "")).toLowerCase();
  const msg = (t) => { document.getElementById("msg").textContent = t; };
  if (!name || name === "index.html") return msg("Hoang's links");
  let links = {};
  try { links = await (await fetch(`/go/links.json?t=${Date.now()}`, { cache: "no-store" })).json(); } catch {}
  const link = links[name];
  if (!link?.url) return msg(`Không có đường dẫn "${name}".`);
  if (link.mode === "embed") {
    document.title = link.title || name;
    const frame = Object.assign(document.createElement("iframe"), { src: link.url, title: document.title, allow: "fullscreen; clipboard-write" });
    document.body.replaceChildren(frame);
    document.body.classList.add("embed");
  } else {
    location.replace(link.url);
  }
})();
