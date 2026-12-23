<div align="center">
  <img src="docs/media/hero.png" alt="PricePilot — shop smarter, buy at the right price" width="100%">

  <p><strong>A smarter way to shop Walmart US.</strong></p>
  <p>Track prices, compare similar products and get notified when the price is right — all from your browser.</p>

  <a href="https://ali-hamza852.github.io/PricePilot/"><img src="https://img.shields.io/badge/OPEN%20PRICEPILOT-087969?style=for-the-badge" alt="Open PricePilot"></a>
  <a href="https://github.com/Ali-Hamza852/PricePilot/releases/latest/download/PricePilot-Connected.zip"><img src="https://img.shields.io/badge/GET%20CHROME%20EXTENSION-183e38?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Get Chrome Extension"></a>

  <a href="https://github.com/Ali-Hamza852/PricePilot/releases/latest"><img src="https://img.shields.io/github/v/release/Ali-Hamza852/PricePilot?color=087969&label=release" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Web-blue" alt="Chrome and Web">

  <a href="#why-pricepilot">Features</a> · <a href="#see-it-in-action">How it works</a> · <a href="#get-started">Installation</a> · <a href="#under-the-hood">Development</a>
</div>

## Why PricePilot?

Found something you love on Walmart? Save it, see how its price changes and choose when to buy. PricePilot brings useful shopping information into one clean workspace.

| Feature | What you can do |
| :--- | :--- |
| **Instant product lookup** | Paste a Walmart US product link or item ID to see its title, image and available price. |
| **Price history** | Explore 7-day, 30-day, 90-day and one-year views with recorded minimum, average and latest prices. |
| **Price-drop alerts** | Set a target below the current price and get an email when the price drops to or below it. |
| **Compare & Lookalikes** | Compare products in the same category across brands and models, or discover similar listings ranked by model and identifiers. |
| **Spending journal** | Record purchases and refunds, organize categories and set a monthly budget in your browser. |
| **Coupon assistant** | Fill a promo code you already have, then review and apply it yourself. |
| **Secure accounts** | Synced wishlists, email verification, strong passwords and Cloudflare Turnstile protection. |

## See it in action

### 1. Find a product. Watch its price.

<img src="docs/media/price-history.gif" alt="Animated PricePilot example showing link lookup, price history and recorded price statistics" width="100%">

**Paste a link → explore its price history → save to your wishlist.** New history starts from the first verified observation. A dashed seven-day example marks dates before recording began.

### 2. Set a target. Let PricePilot check for you.

<img src="docs/media/price-alert.gif" alt="Animated PricePilot example demonstrating a saved price target, a lower price and an email price-drop notification" width="100%">

To get email alerts, choose a target below the current price. PricePilot emails you when the same offer drops from above your target to that amount or less. You can also save an item without alerts.

<sub>Illustrative product walkthroughs using sample prices and simulated interface states. Actual prices and availability depend on Walmart.</sub>

### 3. Compare products in the same category.

Open **Compare** on a Walmart listing and search by product name or brand, with compatible suggestions as you type. Compare a Dell laptop with an HP or Lenovo laptop, for example, to view prices, listed specifications and key differences side by side. Unrelated product types and accessories are excluded.

## Get started

### Try the web app

**[Launch PricePilot](https://ali-hamza852.github.io/PricePilot/)** — preview products without installing anything. Create a verified account to sync your wishlist and enable email alerts.

### Install the Chrome extension

1. [Download PricePilot-Connected.zip](https://github.com/Ali-Hamza852/PricePilot/releases/latest/download/PricePilot-Connected.zip).
2. Extract the archive into a dedicated folder.
3. Open `chrome://extensions` and enable **Developer mode**.
4. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
5. Pin PricePilot to your toolbar, open a Walmart product or paste its link, then sign in to save it.

**Updating?** Replace the files in your existing extension folder with the new release, then click **Reload**. This keeps the same extension installation and its browser storage. PricePilot is currently distributed through GitHub Releases.

## Transparency & privacy

- Prices are in USD and are subject to seller, offer, variant and availability differences. Always confirm at checkout.
- History is based on verified observations, with no synthetic prices in the database. Older unknown dates are explicitly marked when illustrated.
- Watched products are generally checked every one to three days. Brief deals may be missed.
- Wishlist and alerts require a verified account. Spending entries, budgets and saved cross-store offers are browser-local. Automatic account purchase history import is not yet available.
- Walmart and SMTP credentials remain in the server configuration. Read the [privacy statement](privacy.txt) for data-handling details.

## Feedback

Found an issue or have an idea? [Open an issue](https://github.com/Ali-Hamza852/PricePilot/issues) with the extension version, steps to reproduce and a public product link if relevant. Never include passwords, session tokens or private account details.

---

<div align="center">
  <strong>Wait for the right price.</strong>

  <a href="https://ali-hamza852.github.io/PricePilot/">Website</a> · <a href="https://github.com/Ali-Hamza852/PricePilot/releases">Releases</a> · <a href="privacy.txt">Privacy</a>

  PricePilot is an independent shopping tool for Walmart US and is not affiliated with or endorsed by Walmart.
</div>
