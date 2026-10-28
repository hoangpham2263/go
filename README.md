# go

Short paths under `hoangpham.is-a.dev/go/<name>` that lead to my hosting servers, without touching DNS.

- `links.json` maps a name to `{ "url": "...", "mode": "redirect" | "embed" }`.
- `redirect` jumps to the address; `embed` shows it full page in an iframe so the address bar stays on `/go/<name>`
  (the target must be HTTPS and allow framing).
- Managed from https://hoangpham.is-a.dev/domain/ ("Đường dẫn /go").
