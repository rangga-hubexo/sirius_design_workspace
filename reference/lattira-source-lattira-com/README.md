# lattira-source — source.lattira.com reference, frozen 2026-09-24

Fifty-two captures taken from **source.lattira.com**, copied here verbatim before
production capture at **source.thenbs.com** replaced them under the same page slugs.
No account is named because none was used: `lattira-source` is `defaultAccess: public`
with no `login` block, and no `.env.lattira-source*` file has ever existed — the
storefront was captured without credentials.

**This records a host the product served, not the host it serves now.** Every
`capture-meta.json` here carries its own `source_url` on `source.lattira.com` — that is
the authority, not this folder's name. The newest of them ran 2026-09-02, from
`manufacturer-overview`.

Why they were frozen rather than replaced in place, measured 2026-09-24 before anything
was written:

- `https://source.lattira.com/en-us/gb` answers **302** — a *temporary* redirect, not a
  301 — and its target is `http://source.thenbs.com/en-us/gb`.
- The new host titles itself **NBS Source**, not Lattira Source.
- Both locale shapes are live and self-canonical there: `/en/gb` and `/en-us/gb` each
  return 200 and point `canonical` at themselves. These 52 were taken against
  `/en-us/…`; the run that replaced them entered at `/en/gb`.

A temporary redirect to a differently-branded host is not yet proof that the move is
permanent, and these baselines are the only record that the Lattira-branded storefront
rendered as it did. If the move is confirmed, nothing here needs to change; if it is
reversed, this folder is what makes that recoverable.

Not in `registry.json`, not in `sitemap.json`, not scanned by the generators — a frozen
copy, not a second live layer.
