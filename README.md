# DokanPro – Smart Shop Manager
Smart Shop. Simple Business. Bengali by default, currency BDT (৳).

## Run it
**Computer:** unzip, keep all files in one folder, open `index.html` in Chrome.

**Offline + install as app:** service workers need HTTPS or localhost.
- Local test: `python -m http.server 8000` in this folder, then open `http://localhost:8000`.
- Phone: upload the folder to a free HTTPS host (GitHub Pages, Netlify), open it in Android Chrome, then menu > Add to Home screen.

## First steps
Add products, add customers, then sell from the Sell tab. Accounts tab has finance, reports and backup.

## How figures are calculated
- Stock value = quantity × purchase price.
- Gross profit = sales − purchase cost of the items sold.
- Net profit = gross profit + other income − expenses.
- Balance = money received from sales and dues + income − expenses − stock purchases.
- Record money spent on goods as "Stock purchase", not "Expense". Change stock quantity on the product itself.
- Weekly report = chosen date and the 6 days before it.

## Data
Saved in the browser (LocalStorage) on that device only. Clearing browser data erases it, so export a backup often. A file opened directly and a hosted copy keep separate data; use export/import to move it.

## Making an APK
Host over HTTPS and package with PWABuilder (pwabuilder.com) as a Trusted Web Activity.
A plain WebView wrapper needs extra native code for printing, file download/import and confirm dialogs.
