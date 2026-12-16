---
applyTo: '**'
---

# Mockoon website and public docs

- Run commands from this repo's root; the active terminal may be elsewhere. Keep changes focused and preserve unrelated work. Do not commit, push, tag, or deploy unless asked.
- Follow the site's existing components, layouts, and documentation link conventions; use the shared `Hero` for Pro marketing pages. Pro pricing FAQs live in `components/plans.tsx`. This repo owns marketing pages, public docs, and release notes.
- Keep the public Marketplace landing page (`/pro/aws-marketplace/`) separate from post-purchase activation (`/marketplace/aws/`). Preserve the tested trial/Paddle checkout; do not import that page into Marketplace activation or mix provider-specific payment logic.
- Use verified Marketplace listing links and offer terms. Do not promise AWS commitment eligibility, included infrastructure, managed hosting, or automatic provisioning without confirmation.
- Distinguish open-source Mockoon, self-hosted Pro, and legacy cloud. Do not present Pro as open source or advertise bare-metal customer deployment.
- Verify user-visible behavior, prerequisites, paths, flags, and defaults against the implementation. Keep release notes short, use the supplied issue number, and update the intended release file.
- Keep internal runbooks, customer details, secrets, and license keys out of public docs.
