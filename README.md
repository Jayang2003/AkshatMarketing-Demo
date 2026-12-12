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

The web dashboard now has a status funnel and executive ranking, master-data lists, searchable and filterable sales orders, order details, a verification queue, invoice previews, and editable price rules. Order statuses, created invoices, hold reasons and price rules persist in browser local storage. The verification checks, Tally connection, WhatsApp status and invoice items are illustrative; they do not contact external services or calculate real credit, stock, tax or pricing. The web warehouse scan can now unlock invoice printing. Mobile price limits are enforced against sample product data; web rule synchronization remains a later-stage task.

Some Stage 2 scope remains: complete master editing, order creation, full table controls and richer order and invoice data. Stage 1 also still needs the specified Tailwind theme, fake API/loading states and complete shared data model. The next planned stage is the mobile Sales Executive flow after these gaps are addressed.


## Stage 3 progress

The mobile Sales Executive demo includes a local sign-in, dealer accounts and sample ledger, product catalogue, cart, price-limit validation, order submission and tracking, targets, daily reports, voice recording preview, route planning and check-in, demo chat, notifications and profile. Enter any non-empty demo ID and password to sign in. Orders, cart, routes, visit notes and report notes persist in the mobile browser's local storage. Audio recordings are previewed locally and are not retained after submission. Chat is session-only.

The mobile app uses sample product price limits. Its orders and rules do not yet synchronize with the web dashboard, and Tally/WhatsApp are simulated. The route map is an illustration rather than a real map. The other mobile roles remain planned for later stages.


## Stage 4 progress

The web demo now includes inventory and picking lists, a barcode scan simulator with mismatch and rescan, print unlocking, purchase bill upload with editable simulated extraction, sample accounts, Tally sync history and retry, and demo users and permissions. Scan state, purchase metadata and settings persist in the web browser. The invoice screen reflects the scan and unlock state.

Uploaded purchase files are used only for the current preview and are not retained. Extraction, posting, Tally connection, sync retries, account balances and the permission matrix are illustrative; the permission matrix does not change actual navigation access. The demo uses one sample lot per invoice and does not perform real warehouse, accounting or integration operations. Some advanced operations and settings remain read-only sample views.
