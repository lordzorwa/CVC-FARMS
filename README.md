# CVC Farms

Responsive farm storefront for CVC Farms in Ogbaku, Enugu State, Nigeria.

## Run locally

Open `index.html`, or serve the project folder with `python3 -m http.server 8080` and visit `http://localhost:8080`.

## Produce listed

- Pigs
- Chickens
- Turkeys
- Fresh fish
- Frozen chicken only

## Current order and payment flow

The cart persists in the customer's browser. Checkout collects contact and delivery details and sends an order request to CVC Farms on WhatsApp at **+234 803 568 1385**. The second contact, **+234 803 548 7972**, is available as a direct call and WhatsApp link in the footer. Customers can request bank transfer or pay on delivery; the farm confirms stock, delivery cost and verified payment instructions directly.

This static website does not process or verify online card payments. To enable automatic card/bank checkout, connect a payment provider such as Paystack or Flutterwave through a trusted server-side order endpoint, add the farm's merchant account and public key, and verify payment callbacks/webhooks on the server. Never put secret keys or card data in browser code. Customer sign-in in this static demo is not production authentication.

## Images and articles

Product and journal photos use Unsplash URLs; an original local pig-and-farm illustration is in `assets/pig-farm.svg`. Article cards open full written guides in an on-site reader.
