# Demo (mock) APIs

The site has no backend of its own yet. Everything in this folder imitates the
SerVision server so the pages can be clicked through:

- `mockAuthApi` — sign in / sign up / reset password. **No password is checked or stored.**
- `mockTelegramLinkApi` — 4-digit PIN linking. The PIN is shown on the page (`debugPin`)
  because there is no real bot behind it.
- `mockAccountApi` — data for the personal account.

To connect the real server, write `http*Api` implementations of the same
interfaces (`AuthApi`, `TelegramLinkApi`, `AccountApi`) and switch the exports in
`src/features/*/api/index.ts`. Nothing else has to change.
