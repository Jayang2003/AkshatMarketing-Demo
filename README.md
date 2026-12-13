# Distributor workflow demo

A frontend-only demonstration for a fictional electricals and fans distributor in Ahmedabad. All dealers, staff, amounts, phone placeholders, orders and delivery information are sample data. No live business system is connected.

## Run locally

Requires Node.js 20 or newer. In separate terminals, run:

```sh
npm install
npm run dev:web
npm run dev:mobile
```

Open the dashboard at http://localhost:5183 and the mobile app at http://localhost:5184 in the same browser, using the same hostname for both. Keep the dashboard tab open while using shared mobile workflows. Local storage must be enabled. Ports 5183 and 5184 are fixed.

Run `npm test` for workflow and bridge checks, and `npm run build` to type-check and build both applications.

## Demo data

A fresh browser starts with 40 fictional dealers in Ahmedabad areas, 120 product variants with SKUs, barcodes, prices, limits, colours and stock, eight sales executives, 60 orders in several statuses, 30 invoices, six vehicles and five drivers. It also includes example planned, in-transit and completed trips, outstanding amounts and simulated message logs. Numbers and phone placeholders are fictional; the route map is illustrative.

Browser storage is separate for each port. Switching from the old ports to 5183 and 5184 starts with fresh demo data; records saved at the old addresses remain there and are not automatically moved. Existing browser data at these new ports is preserved and can differ from this fresh-browser dataset. Earlier independently created mobile or retailer tasks and legacy invoices retain their previous state. No automatic reset is performed.

## Try the shared workflow

1. In the mobile app, sign in with any non-empty demo ID and password. Select **Sales Executive** or **Dealer / Retailer**, choose a dealer or catalogue products, and place an order within the price limits.
2. In the web dashboard, select **Billing Operator** and open **Sales → Order verification**. Review the order and approve and convert it to an invoice, hold it, or reject it with a reason.
3. Select **Warehouse Picker** in mobile, or **Warehouse Manager** in web. Scan the barcode once for each required unit. A wrong model, excess or shortage prevents confirmation. Confirm the exact quantities to unlock invoice printing.
4. In web, select **Delivery Manager**, open **Delivery planner**, select unlocked invoices in an area, assign an available vehicle and driver, and start the trip.
5. In mobile, select **Driver / Helper**, open the trip and record arrival. Scan all units, add any delivery note, attach a proof photo and complete the stop. The web dashboard shows the delivery status, note, proof and locally queued demo messages.
6. Select **Admin / Owner** on mobile for the business dashboard, approvals, orders, team and tools. Held orders can be approved or rejected from the owner approval queue; approved orders return to the web billing queue. Delivery mismatch decisions are recorded without changing delivery status. The Guided Demo includes the owner approval step.
7. Managers can set sales targets and assign dealer visits in web; the sales executive can complete visits, submit working or voice reports, and use the local team chat in mobile. Web-created models and price rules are shared with the mobile catalogue.

The web dashboard?s **Accounts ? Payables outstanding** and **Purchase ? Supplier outstanding** pages share sample supplier bills with **Purchase entries** and **Payments**. Recording a demo payment updates the supplier ledger and balances in browser storage; no bank or Tally transaction is made. Previously saved purchase bills remain included.

The web dashboard?s **Accounts ? Receipts / collections** page records demo receipts in browser storage. Received payments reduce the linked dealer?s open invoices and ledger balance; pending cheques affect the ledger only when marked cleared. Bounced and pending cheques are excluded from collected totals. Receipt dates must be on or after the latest open bill or recorded receipt. Tally synchronization is simulated.

Both apps communicate through a browser-local bridge. Commands made while the dashboard is closed stay queued until it is open again. Photos and voice reports are compressed and stored in browser storage, subject to size and browser quota limits. The Guided Demo is a separately simulated walkthrough.

## Scope and limitations

This is a client demo, not a secure multi-user or production application. Browser-local data does not synchronize between browsers or devices. Demo sign-in and role controls do not provide real authentication or server-side authorization.

TallyPrime, WhatsApp Business, live maps and GPS, OCR and AI are not connected. Messages are simulated and never sent; arrival is manual, maps and ETAs are illustrative, and proof photos and reports are not uploaded to a server. Some master data, purchase and accounting screens remain demonstrations rather than complete operational workflows. Live integrations and business policies can be defined after demo approval.
