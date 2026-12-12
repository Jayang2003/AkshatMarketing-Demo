# VyaparFlow demo

A frontend-only distribution workspace. Stage 1 establishes the two React projects, shared design tokens, typed sample data, and role-aware web navigation. Data is illustrative and does not connect to Tally or a server.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm run dev:web
npm run dev:mobile
```

Open the local URLs printed by Vite. Run `npm run build` to type-check and build both projects.

## Stage 1 scope

- `web-dashboard`: responsive admin shell, role switcher, permission-aware navigation, overview, searchable example data tables, and page-level access checks.
- `mobile-app`: responsive phone-frame scaffold and role switcher for later mobile stages.
- `shared`: design tokens, reusable UI foundations, typed dealer, product, executive and order data.

Module pages with a preparation message are intentionally awaiting their planned implementation stages. The overview figures are illustrative and do not yet update from workflow actions. The two apps do not yet share live state; guided demo and localStorage synchronization are planned for Stage 7.

## Stage 2 progress

The web dashboard now has a status funnel and executive ranking, master-data lists, searchable and filterable sales orders, order details, a verification queue, invoice previews, and editable price rules. Order statuses, created invoices, hold reasons and price rules persist in browser local storage. The verification checks, Tally connection, WhatsApp status and invoice items are illustrative; they do not contact external services or calculate real credit, stock, tax or pricing. Print unlocking and price enforcement depend on later workflow stages.

Some Stage 2 scope remains: complete master editing, order creation, full table controls and richer order and invoice data. Stage 1 also still needs the specified Tailwind theme, fake API/loading states and complete shared data model. The next planned stage is the mobile Sales Executive flow after these gaps are addressed.
