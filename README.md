# ASTHETIC PRODUCTS

Premium dark digital-products storefront built with Next.js 16 and prepared for Vercel.

## Run locally
1. Install Node.js 20.9 or newer.
2. Extract this project and open a terminal in the project folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Add your own Whop hosted checkout URLs to the three `WHOP_CHECKOUT_*` variables.
6. Run `npm run dev` and open http://localhost:3000.

## Connect Whop checkout
This starter uses Whop-hosted checkout links. In your Whop dashboard, create each digital product/plan and copy its hosted checkout URL. Set:
- `WHOP_CHECKOUT_STARTER`
- `WHOP_CHECKOUT_CREATOR`
- `WHOP_CHECKOUT_BUNDLE`

The server route `/api/checkout` only redirects to HTTPS Whop URLs and does not expose private API credentials. The included product names/prices are demo content: make them match the plans you create in Whop.

For multiple products in one cart, create a combined bundle/plan in Whop and adapt the cart checkout flow to that bundle. This starter intentionally does not pretend that separate plan links can be charged as one order.

## Vercel deployment
1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project**, import the repository, and deploy.
3. In Project → Settings → Environment Variables, add the same `WHOP_CHECKOUT_*` values and `NEXT_PUBLIC_STORE_URL` using your assigned `https://<project>.vercel.app` URL.
4. Redeploy after adding/changing environment variables.

Vercel automatically assigns a temporary `.vercel.app` deployment URL.

## Before accepting real orders
- Replace all sample products, prices, artwork, support email, and copy.
- Configure product delivery/download access inside Whop.
- Configure and test Whop webhooks for server-side payment confirmation and fulfillment. This starter does not yet record paid orders or automatically deliver files.
- Test in Whop sandbox first. Move to live checkout only after the account owner has completed Whop's eligibility and onboarding requirements.
- Add your privacy, refund, terms, and contact pages/policies.

Never commit `.env.local`, API keys, or webhook secrets. Never put private secrets in `NEXT_PUBLIC_*` variables.
