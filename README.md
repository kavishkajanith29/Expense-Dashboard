# 💰 Personal Finance Dashboard

A clean, responsive React dashboard that reads directly from your Google Sheets finance tracker.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure your Google Sheet (see below)

# 3. Run the dev server
npm run dev
```

## 🔗 Connecting Your Google Sheet

### Step 1: Make the sheet public
1. Open your Google Spreadsheet
2. Click **Share** (top right)
3. Change access to **"Anyone with the link"** → **Viewer**
4. Copy the link

### Step 2: Get the Sheet ID
From the URL:
```
https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit
```
Copy the long string between `/d/` and `/edit`.

### Step 3: Paste into config
Open `src/config.js` and paste your Sheet ID:

```js
export const SHEET_ID = "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms";
```

Also update `SHEET_TABS` if your tab names differ from what's listed.

## 📊 Features

- **Summary Cards** — Total amounts, spending, credit available, pocket balance
- **Monthly Spending Bar Chart** — Spending vs balance per account
- **Income vs Expense Chart** — Side-by-side comparison per account
- **Pocket Money Donut** — Breakdown of pocket expenses by category
- **Credit Card Gauge** — Visual utilization meter
- **Transaction Tables** — Filterable by income/expense, expandable
- **Dark Mode** — Automatically detects system preference, togglable
- **Month Selector** — Switch between months instantly
- **Caching** — Already-loaded months are cached for fast switching

## 🏗 Project Structure

```
src/
├── components/
│   ├── charts/
│   │   ├── SpendingBarChart.jsx
│   │   ├── PocketPieChart.jsx
│   │   ├── CreditGauge.jsx
│   │   └── IncomeExpenseChart.jsx
│   ├── tables/
│   │   └── TransactionTable.jsx
│   └── ui/
│       ├── SummaryCards.jsx
│       ├── MonthSelector.jsx
│       ├── LoadingState.jsx
│       └── SetupBanner.jsx
├── hooks/
│   └── useSheetData.js        ← data fetching + caching
├── utils/
│   ├── sheetsParser.js        ← Google Sheets → JS objects
│   └── format.js              ← LKR formatting, labels
├── pages/
│   └── Dashboard.jsx
├── config.js                  ← ⬅ PUT YOUR SHEET ID HERE
├── App.jsx
└── main.jsx
```

## ⚙️ Sheet Layout Expected

Based on your screenshot, the app expects this column layout:

| Cols A–D | Col E (gap) | Cols F–I | Cols J (gap) | Cols K–N | Cols O–P (gap) | Cols Q–T |
|----------|------------|----------|-------------|---------|---------------|---------|
| People's Bank | | Sampath Bank | | Credit Card | | Pocket Money |

Summary rows:
- Row 2: Bank Balance / Balance
- Row 3: Total Amount / Total Expense  
- Row 4: Total Withdrawal & Expense / Credit Available / Total Balance

## 🛠 Built With

- React 18 + Vite
- Tailwind CSS
- Recharts
- Lucide React icons
- DM Serif Display + DM Sans fonts
