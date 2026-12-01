# TunersCloud Console (template)

A standalone console template for [tunerscloud.com](https://tunerscloud.com), built with Vue 3, Vite and **Tailwind CSS v4**: fixed header, collapsible sidebar with a filter box, page header, content cards and a footer with version.

Demo data only. No backend, no auth — it is the panel shell and the ten screens, ready to wire to the real API.

## Screens

| # | Screen | What it holds |
|---|--------|----------------|
| 1 | Dashboard | MRR, active suppliers, new sign-ups, failed payments, revenue chart, system health, jobs needing a nudge |
| 2 | Suppliers | every tenant with plan, status, dealers, jobs, MRR + view / edit plan / log in as / suspend |
| 3 | Dealers | dealers across suppliers with credits, spend and last order |
| 4 | Domains & sites | custom domains, DNS and SSL state, platform subdomains |
| 5 | Plans & pricing | plan cards, limits, add-ons, trial rules |
| 6 | Subscriptions & billing | subscriptions, invoices, failed payments with dunning, coupons |
| 7 | Widgets | vehicle / DTC / Bosch / rego widgets, keys, domain locks, calls |
| 8 | Vehicle data | makes, models, engines, stages, Bosch + DTC databases, imports |
| 9 | Support & jobs | tickets, stuck file jobs, forwarded jobs |
| 10 | Settings & staff | staff and roles, payment gateways, email templates, audit log |

Row actions use AdminLTE-style icon buttons (view, edit, duplicate, revoke, delete) with tooltips.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## Structure

```
src/
  App.vue               shell: header, sidebar, page header, footer
  nav.js                sidebar groups
  routes.js             ten routes (hash history, so it previews anywhere)
  data.js               demo rows for every screen
  components/
    Icon.vue            inline icon set
    DataTable.vue       search, status filter, pagination, action icons
  pages/
    Dashboard.vue  TablePage.vue  Plans.vue  Settings.vue
public/brand/           logo.png, icon.png
```

## Design notes

- Brand orange `#f97316` is used for backgrounds only (active sidebar pill, primary buttons, avatar, logo). The canvas, cards, tables and inputs stay dark.
- Status pills: green (active, paid, verified), amber (trial, pending, review), red (past due, failed, stuck), grey (suspended, expired).
- Sidebar collapses to an off-canvas drawer below 1024px.
