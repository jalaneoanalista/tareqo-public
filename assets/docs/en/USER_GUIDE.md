# User Guide — TAREQO ERP

A simple and complete guide to using your day-to-day management system: stock, sales, customers, money and reports — all in one place.

> **Need to fix something?** Check the [Troubleshooting guide](TROUBLESHOOTING.md).

---

## 1. Signing in

1. Open the **TAREQO** app on your phone.
2. Type your **e-mail** and **password**.
3. Tap **Sign in**.

> **First time?** Tap **Sign up**, fill in your details (name, e-mail, password), confirm your e-mail and register your business. You're in straight away with a **14-day free trial** — no approval needed. The **first step is to register your store**: products, sales and cash are kept in it, so the app only opens after that. To continue after the trial, choose a plan in **Stores → Choose a plan** (the Tareqo team confirms the activation after payment).

> **Forgot your password?** Tap **"Forgot password?"** on the sign-in screen and follow the link sent to your e-mail.

### Two-Factor Authentication (2FA)

If two-step verification is enabled for your account, after typing your password the app asks for the **code from your authenticator app** (e.g., Google Authenticator). Type the 6-digit code to sign in.

- To enable or manage 2FA: **More → Security → Two-Factor Authentication**. Keep the backup key shown during setup — it lets you sign in if you lose your phone.
- In SaaS mode, the owner can **require** 2FA for money operations: **Stores → Settings**.

---

## 2. Home screen (Home)

The home screen shows your business summary **for the active store**, with a **period pill** at the top (**Today** by default — tap for Week, Month or All) and the **active store** switcher:

- **Sales** of the period (with a % comparison against the previous period)
- **Cash** of the period
- **To receive (credit)** — with a count of owing customers
- **Today's activity**: sales, stock intake, credit payments, expenses and alerts — tap an event to see the details.

### Expiry alerts

- **Yellow** = product is **about to expire** (less than 30 days of shelf life).
- **Red** = product **has already expired** and still has stock.
- Tap the alert to see which product and lot are involved.

### Quick actions

The **Sell** button, in the centre of the bar, opens the sale from any screen. **Home** has buttons for **Expense**, **Product**, **Customer** and **Credit**. On the other screens, **+** creates something for that screen.

When something is waiting, Home shows **To do today**: a register left open, overdue credits and products to restock. Tap the line to deal with it.

To go faster, swipe a credit to the left to collect it, or a product running low to restock it.

### Navigation

The bar has **Home**, **Sales**, **Sell**, **Products** and **More**. On wide screens it moves to the side. **More** gathers everything else in groups (Money, Store, Management and App), with search. **Finance** is there and also on the **Cash** card on Home. Purchases, Stock and Reports are for the **owner/manager** only.

### Reminders and shortcuts on the phone

In **More > Reminders** you choose when the phone tells you about credit due that day and a cash register left open. It works with the app closed, and the reminders show no names or amounts. They show what the app knew the last time you opened it.

On the phone's home screen, press and hold the TAREQO icon to go straight to **Sell**, **Scan code** or **Expense**.

When there is a new version, a bar appears at the top. Tap **Update** to download it.

### On a computer (Windows and Web)

- The **menu is on the left**. Stores, Add-ons, Security, Printer and the appearance (light or dark) are in **Settings**, the cog at the bottom of the menu, or `Ctrl+,`.
- Click a row and its **details open next to the list**. The `↑` `↓` arrows change record, `Enter` moves into the details and `Esc` closes them. Drag the divider to change the width.
- **Right-click** a row, or click **⋯**, to see its actions.
- `Ctrl+K` searches products, customers, sales and pages. `F2` starts a new sale. `?` shows every shortcut.
- On Home, click a figure to open the page it comes from.
- At the checkout, `F3` searches, `F4` goes back to the barcode and `Ctrl+Enter` confirms the sale.

---

## 3. Stores — which store am I viewing?

The system can have **multiple stores** (e.g., Central Store, Neighbourhood Store). Each store has its **own stock, sales and cash**.

- **Quick switch:** tap the **pill with the store name** at the top of Home (and on the app bars of Products, Sales, Wallet and Customers) and pick the store — everything shows that store's data instantly.
- You can also switch in **More → Stores → Settings tab → "Active store"** section.

> With a single store, the switcher doesn't appear — there is nothing to choose.

---

## 4. Products

### Adding a product

1. Open **Products** → tap **New product**.
2. Fill in the **name** and, if you want, the **description**.
3. Enter the **purchase price** and the **sale price**.
4. **Stock quantity**: enter how many units you have (e.g., `50`).
5. **Photo (optional)**: tap the photo area to **take a picture** or **pick from gallery**. The photo shows in the product list and helps at checkout.
6. **Expiry date (optional)**: tap **Set expiry date** and pick the due date. The system warns you when it's about to expire.
7. **Sold by weight?** Turn on **"Sold by weight (fraction)"** for products sold per kilo/litre (e.g., bulk rice, bulk oil) and choose the unit (kg, g, l, ml). Checkout then accepts quantities like `1.75 kg`.
8. **Code/PLU**: optional — used by label scales (up to 5 digits) and the barcode reader.
9. **Warn below** (in **More details**): below this quantity the product joins the **To restock** list. Empty = 5.
10. **VAT exempt**: shown if the owner has set a VAT rate (section 10).
11. Tap **Add product**.

### Editing / deactivating a product

- Tap a product in the list → **Edit product**.
- You can change the name, prices, stock (**manual adjustment** — to correct many products use the stock count, below), photo, expiry date and the **Active product** status.
- **Deactivate** (`Active product` off): the product disappears from checkout and purchases but **stays in history** with its stock kept — you can reactivate it later.
- To remove the photo, tap **Remove photo**.

> **Warning:** If the photo can't upload (e.g., no internet), the product is still saved — you'll see a notice and can add the photo later through Edit.

> **Filters:** at the top of the product list, the filter icon opens search by name, status, stock type, availability and price range.

### Keeping track of stock — owner/manager

In **More → Stock**:

- **To restock**: products below their minimum. From there you open a purchase already filled in.
- **Movements**: every item in and out, with who did it and why.
- **Record loss**: product spoiled, expired, stolen or for own use. It leaves stock without counting as a sale.
- **Stock count**: count the whole store or one category, by hand or with the barcode reader. You can stop and continue later. At the end you see the differences before applying them, and you can keep selling while you count.

---

## 5. Sales (Checkout)

1. Tap **New sale** (or **Sell**, in the centre of the bar).
2. Search for the product or **scan the barcode** (camera or label scale).
3. Adjust the **quantity** (weight products accept decimals: `1.75`).
4. Choose the **payment method**: Cash, Debit card, Credit card, M-Pesa, E-Mola or Bank transfer.
5. Tap **Confirm sale**.

On the same screen you can also:

- **Discount**: an amount or a percentage. The owner sets the most employees can give (10% to begin with).
- **Several items with the camera**: the camera stays open; scan one code after another and tap the button at the bottom to finish.
- **Review the sale**: tap the total at the bottom to change quantities or remove items.
- **Split or credit**: part in cash, part in M-Pesa, or leave the rest as credit for a customer.
- **Put on hold**: keeps an unfinished sale so you can serve someone else. It stays on this device only.

> ✓ Stock is deducted automatically — **oldest lot first** (FIFO), so nothing expires sitting on the shelf.

To find an old sale, type its number, product, payment or customer name in **Sales**. The name exists on credit sales and on sales that came from a quotation.

### Receipt and sharing

- Tap a sale in the list to see its **details** (items, total, payment method).
- **Share receipt**: generate the sale receipt and share it via **WhatsApp** or another app (you can also share it as an **image**).

### Printing receipts

1. Open **More → Printer** and choose the connection and the paper width (58 or 80 mm).
2. Tap **Print test**. If accents come out wrong, turn on **Print without accents**.
3. If you like, turn on **Print after each sale** and **Open the cash drawer**.

| Where you use TAREQO | System printer | Network thermal | Bluetooth thermal |
|---|---|---|---|
| Android | Yes | Yes | Yes |
| iPhone and iPad | Yes | Yes | No |
| Windows | Yes (including installed USB printers) | Yes | No |
| Browser (Web) | Yes | No | No |

To print an old receipt, open the sale → **Share receipt** → **Print**. If the printer fails, the sale is still saved.

The receipt shows the tax number (NUIT), phone and closing message set on the store.

### Returning items (owner/manager only)

Open the sale → **Return items** and choose how many come back. Stock returns to the same lots and the money leaves the register, or reduces the debt if the sale was on credit.

### Cancelling a sale (owner/manager only)

If a sale was made by mistake:

1. Open the sale **details** → **Cancel sale** → confirm.
2. Stock **returns to the exact lots** that were sold (expiry and cost preserved) and the cash is **reversed**.
3. The sale **stays in history** marked as "Cancelled" (for auditing), but **leaves reports, KPIs and the day summary**.

> In SaaS mode with MFA required, confirming a sale (and other money operations) may ask for the **authenticator code** — that's the server protecting your cash.

---

## 6. Purchases (stock intake) — owner/manager

1. Open **More → Purchases** → tap **New purchase**.
2. Enter the **supplier** — the ones already used are suggested; contacts are kept in **More → Suppliers**.
3. Add the purchased products and quantities.
4. **Expiry (optional)**: for perishable products, choose the lot date.
5. Choose how you paid. If **on credit**, the debt to the supplier is recorded.
6. Confirm the purchase. Stock increases immediately and, if you already paid, the expense leaves the cash.

---

## 7. Customers and Credit

- **Customers**: register your customers with name, phone and e-mail (**More → Customers**).
- **Register credit**: when a customer takes goods to pay later, register the amount and due date (**Home → Credit**).
- On the **Wallet → Credit** tab you see:
  - **Pending** = who still owes (total to receive).
  - **Settled** = history of who already paid.
- When the customer pays, tap to receive and enter the amount. You can receive **only part**: what is left stays visible. The money **enters the cash automatically**.
- **Customer page**: tap the customer to see what they owe, bought and paid, and to remind them of the debt via WhatsApp.
- **Credit limit** (optional, on the customer page): above it an employee cannot sell on credit; the owner and managers can.

---

## 8. Finances (Wallet)

The **Wallet** tab shows money movements: **income**, **expenses** and the **balance**.

- **Add transaction**: from the **+** → **Add expense** (or from the tab itself, for income).
- **Pending**: leave it checked if the amount hasn't been received/paid yet — it only counts in the **realized cash** once received/paid.
- On pending items:
  - **Receive** (pending income): confirms the money came in → it starts counting in the cash.
  - **Pay** (pending expenses — bills to pay): confirms the payment → it starts counting in the cash.

### Cash register: open, move and close

Each person has **their own register** in each store (**More → Cash register**, or the card on Home).

1. **Open register**: count the change you start with and enter it in **Opening cash**.
2. During the day: **Cash in** when you put money in the drawer, **Cash out** when you take it. They count neither as a sale nor as an expense.
3. **Close register**: count the money and enter the amount. Only then does the difference appear: correct, over or short.

- If you sell with the register closed, TAREQO warns you. The owner can **require** it to be open in **Stores → Settings**.
- Owner and manager see registers opened by others and can close them.
- Each register's report can be shared as PDF.
- With operations still to be sent from this device, wait for the internet before closing.

### Closing the day — owner/manager

In the **Wallet**, tap **Cash closing**. It brings everyone's registers together: the day's sales, amounts by payment method and the expected cash. Count, enter the amount and tap **Confirm closing**. If you make a mistake, you can redo the day's closing.

---

## 9. Reports — owner/manager

Open **More → Reports** and see your business performance:

- **Revenue** (how much you sold in the period)
- **Gross profit** and **margin**
- **Best sellers** (the products that sell the most)
- **Sales per day**

Use the filters: **Today**, **7 days**, **This month**, **All**.

### Exporting and sharing

Tap **Export** → choose **Export CSV** or **Export PDF**. The report is generated and you can **share** it via WhatsApp, e-mail or save it on your phone.

---

## 10. Stores and Employees (owner)

Open **More → Stores** — there are 4 tabs:

- **Stores**: register your stores. Each store has its own stock and cash. On the store's page set the tax number (NUIT), the phone and the message at the end of the receipt.
- **Employees**: create accounts for the people who work with you and choose the role:
  - **Manager**: operates everything, except store/employee management.
  - **Employee**: sells only (can't add products, see reports, make purchases, cancel sales or close the day; opens and closes their own register).
  - Deactivate an employee any time — they **lose access immediately**.
- **Upgrades**: view and request a plan change.
- **Settings**: change the **Active store**, the **currency** (MZN, BRL, USD, EUR), the **language** (Portuguese/English/French) and **Require MFA for money operations** (SaaS mode). Also here: **Require an open register to sell**, the **highest discount for employees** and **VAT**.

### VAT

It starts turned off. If your business charges VAT, choose the rate in **Settings**. Prices **do not change**: they already include the tax, and the receipt now shows how much of it is VAT. **Reports** show the VAT for each period, without cancelled sales or returns. Sales made before you turned VAT on count as without VAT.

> The TAREQO receipt is **not a certified invoice**. Confirm the rate and your obligations with your accountant.

---

## 11. Security (all accounts)

In **More → Security** you'll find:

- **Two-Factor Authentication**: enable/manage the second factor (authenticator app). With 2FA on, signing in and confirming money operations asks for the 6-digit code.
- **Change password**: change your password (asks for the current one to confirm).
- **Biometric Authentication**: unlock the app with fingerprint/face (if the device supports it).

---

## 12. Add-ons (owner)

**More → Add-ons** shows the extras active on your plan (managed by the administrator):

- **Custom Invoice**: create invoices with your brand layout (logo, colours), per-store automatic numbering and **WhatsApp** sending.
- **Quotations**: create quotations with a custom template and track status — **draft → sent → accepted/rejected**. Exports to PDF. **Make sale** opens checkout already filled in with the quotation.
- **Advanced Reports**: financial KPIs, products by stock, cash flow and low stock.
- **Employee Management**: attendance log (clock-in/out), **commissions calculated on real sales** per seller and monthly targets with progress.
- **Store Transfers**: move stock between stores of your business — deducted at origin, added at destination in a single step, with history. Cost and expiry travel with the product.

---

## 13. Offline sync (SaaS mode)

If the internet drops during a sale, purchase, credit, settlement or cancellation:

1. The operation is **safely stored on the device** (the app warns "saved offline").
2. As soon as the connection returns, the app **re-sends everything automatically** — no duplicates.
3. The **banner on Home** shows how many operations are pending; tap **Sync** to re-send right away.

> Pending operations may also ask for the **2FA code** while syncing, if MFA is required.

---

## 14. Quick tips

- Always double-check the **total** before confirming a sale.
- Warning: Check the **expiry alerts** every week — expired product is lost money.
- Products with a **photo** are much easier to identify at checkout.
- The app keeps your session secure — you only sign in once (and can use biometrics to unlock).
- Need a connection to sell? Only the first time you sign in. After that, the app opens offline with the last saved data (up to 7 days) and sales wait in the queue (section 13) until the connection is back.

---

## 15. Frequently asked questions (FAQ)

**I forgot my password.**
Tap **"Forgot password?"** on the sign-in screen and follow the link sent by e-mail.

**I registered but can't sign in.**
First confirm your e-mail: open the confirmation link we sent (check **spam** too). Then double-check your e-mail/password. If it still fails, contact support.

**It asked for a 6-digit code after my password.**
That's **Two-Factor Authentication**. Open your authenticator app and type the current code. Lost your phone? Use the backup key you saved when enabling 2FA.

**Can a deactivated employee still sign in?**
Not for long: access is **revoked instantly** when the owner deactivates them. If an old session is still open, close and reopen the app.

**I sold by mistake. How do I undo it?**
Open the sale → **Cancel sale** (owner/manager only). Stock returns to the exact lots and the cash is reversed. The sale stays in history marked as **Cancelled**.

**My stock doesn't match what I counted.**
Check for un-cancelled sales, purchases, or manual stock adjustments made in product edit. See the history in **More → Stock → Movements** and correct it with **Stock count** (owner/manager).

**A product photo doesn't show up.**
The photo may have failed to upload due to lack of internet at the time (the product is still saved). Open the product → **Edit product** → add the photo again. If it persists, see the [Troubleshooting guide](TROUBLESHOOTING.md).

**The cash closing shows a "shortage".**
The expected amount is the opening cash, plus everything that came in as cash (sales, credit received, cash in), minus what went out as cash (expenses, purchases, returns, cash out). Card, M-Pesa, E-Mola and transfers don't count. Check whether someone took money without recording a cash out or an expense.

**Can I have more than one store?**
Yes — the number of stores depends on your **plan** (see **More → Stores → Upgrades**). Each store has separate stock, sales and cash.

**Do cancelled sales count in reports?**
No. Cancelled sales stay in history (auditing), but **leave** revenue, KPIs and the day summary.

**Can I export reports?**
Yes — **Export CSV** or **Export PDF** on the Reports screen, and share via WhatsApp, e-mail, etc.

**What are Add-ons and how do I activate one?**
Add-ons are extras of your plan (custom invoice, quotations, advanced reports, employee management, transfers). They are **activated by the administrator** — to request one, use **More → Stores → Upgrades**. Once active, they appear in **More → Add-ons**.

**The app suddenly changed language/currency?**
Currency and language are set by the owner in **More → Stores → Settings** and apply to the whole business, instantly. If they changed, a setting was changed — you can change it back there.

**How is the employee commission calculated?**
From their **real sales** (sales registered with the employee's account active), using the rate set by the owner in **More → Add-ons → Employee Management** (500 points = 5%).

---

*Questions not answered here? See the [Troubleshooting guide](TROUBLESHOOTING.md) or talk to the store owner / support.*
