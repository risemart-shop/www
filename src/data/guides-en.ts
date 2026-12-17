import type { Guide, GuideSlug } from '@/data/guides';

export const EN_GUIDES: Record<GuideSlug, Guide> = {
  'create-online-store': {
    title: 'How to Create an Online Store in Thailand: A Launch Checklist',
    description: 'Build an online store for your Thai business. Prepare your products, choose a storefront template, set up PromptPay and shipping, and test mobile checkout.',
    intro: 'If you already sell products, start with what is ready to ship. You do not need your entire catalogue on day one. A store should show prices and shipping costs, let customers place an order, and tell you what to send and to whom once payment is confirmed.',
    sections: [
      { heading: 'Prepare the product details customers ask for', text: 'Start with three to five products. Add photos, prices, colours or sizes, and stock for each option. If two medium shirts are available but large is sold out, customers should see that before ordering instead of having to ask in chat.' },
      { heading: 'Choose a storefront and test its ordering system', text: 'A template helps you arrange photos, apply your logo, and set brand colours. Also check whether the cart calculates the total and shipping correctly, and whether you can see order statuses and add tracking numbers. If buyers must send their selections back to you for a quote, the site works more like a catalogue than an online store.' },
      { heading: 'Test an order on your phone before sharing the link', text: 'Open the link from a chat just like a customer would. Choose a product option, check the total, and confirm that the order appears with the right status. Test again with a sold-out item or an unconfirmed payment so you know what the buyer and the shop will see.' },
    ],
    action: { href: '/en/#journey', label: 'See the demo from product selection to order' },
  },
  'storefront-examples': {
    title: 'Online Store Website Examples: How to Choose an Ecommerce Template',
    description: 'Compare what fashion, packaged food, and lifestyle stores need from an ecommerce template, then try the mobile storefront demos.',
    intro: 'Choose a template based on what customers need to know before buying, not just its colours or hero image. Open the storefront on your phone and see how easily you can find a product, its price, and the way to order.',
    sections: [
      { heading: 'Fashion stores: make colours and sizes easy to find', text: 'Put product photos, prices, size charts or measurements, and available options together. Test a long product name and several colours to make sure the buy button remains easy to find and buyers can tell which option they are selecting.' },
      { heading: 'Snack and coffee stores: show what is ready to ship', text: 'Distinguish in-stock items from products that need more time. For snacks, include pack size and storage instructions; for coffee, show weight and roast level. Do not leave information that affects a purchase in the photos alone.' },
      { heading: 'How to compare two storefront demos', text: 'On your phone, find one item and add it to the cart. Try the same kind of item in two templates and compare how easily you can read prices and product details. Risemart shows eight demo themes to illustrate different designs; not all eight are planned for the Pilot.' },
    ],
    action: { href: '/en/#themes', label: 'Try the storefront theme demos' },
  },
  'promptpay-checkout': {
    title: 'Accept PromptPay on an Online Store: QR Checkout and Slip Verification',
    description: 'See how PromptPay checkout works in Thailand, who receives the transfer, how slips are matched to orders, and when the merchant needs to check manually.',
    intro: 'An online store should show the total before the customer scans a PromptPay QR code and let them attach the slip to that order. That removes the need to send a screenshot back in chat and match it to an order by hand.',
    sections: [
      { heading: 'Who receives the money?', text: 'In the planned Risemart Pilot checkout, customers transfer money straight to the merchant’s PromptPay account. Risemart does not hold the money. Buyers see the total before paying and do not need to create an account to place an order.' },
      { heading: 'Does submitting a slip confirm payment?', text: 'No. A slip is evidence submitted for verification. Risemart uses Slip2Go to check details such as the amount, recipient account, and duplicate submissions. If the transfer cannot be confirmed, the shop needs to verify that the money arrived before changing the order status and shipping.' },
      { heading: 'Is a stock hold the same as payment confirmation?', text: 'No. The Pilot plan reserves stock for 15 minutes when an order is created and releases it if the order remains unpaid when the hold ends. Stock reservation and payment verification are separate; seeing a QR code does not mean the order is paid.' },
    ],
    action: { href: '/en/#journey', label: 'See the slip verification and order status demo' },
  },
  'online-store-cost': {
    title: 'How Much Does an Ecommerce Website Cost in Thailand?',
    description: 'Compare first-year costs for an online store builder, a custom ecommerce website, and a marketplace, including domains, order fees, and staff time.',
    intro: 'The upfront website price is only part of the cost. Compare a full year of platform or development fees, domain costs, charges tied to orders, and the time your team spends running the shop.',
    sections: [
      { heading: 'When does an online store builder make sense?', text: 'A store builder can work well if your shop uses a standard ordering process. Check whether the plan includes the cart, payments, and order management, what the templates let you customise, and how costs change as you take more orders. Risemart has not announced public pricing.' },
      { heading: 'How do custom websites and marketplaces compare?', text: 'A custom website can make sense if you need a workflow a store builder does not offer. Agree on the cost of changes and who maintains the site after handover. A marketplace can reach shoppers already browsing there, but include any promotions the shop pays for. You do not have to choose just one channel.' },
      { heading: 'Estimate using your order volume, not only the starting price', text: 'First-year cost = setup + annual recurring costs + order-related charges + staff time. Run the numbers for a typical month and a promotion month. Separate shipping you would pay anyway from platform costs, and ask each provider for a quote that covers the same items. For example, a ฿500 monthly plan × 12 + ฿600 for the domain + ฿1,200 in order fees = ฿7,800 for year one, excluding tax, shipping, and staff time. These are hypothetical numbers, not Risemart pricing or a market estimate.' },
    ],
    action: { href: '/en/#journey', label: 'See which steps the Risemart demo covers' },
  },
  'shop-link-from-social': {
    title: 'How to Create and Share an Online Store Link for LINE, Instagram, and Facebook',
    description: 'Learn when to share a storefront link, product link, or payment link so customers can order from your social profile or chat.',
    intro: 'When buyers repeatedly ask about price, colour, or stock, share the product page that answers those questions. If they are still deciding what to buy, share the storefront. You do not need to make a new link for every enquiry.',
    sections: [
      { heading: 'When to use a storefront, product, or payment link', text: 'Use the storefront link in your bio or welcome message. Send a product link when someone asks about a specific item. Use an order or payment link for an order that already exists, and do not post it publicly if it exposes buyer information.' },
      { heading: 'Tell customers what they can do after tapping', text: 'For example: “Use this link to check colours, sizes, and what is in stock. Add what you want to the cart to see the total, including shipping.” Only promise what the store can do, and do not say stock is reserved before an order is created.' },
      { heading: 'Test the link in the apps your customers use', text: 'Open the link from LINE or Instagram on your phone. After switching back from the banking app, check that you can find the same order and attach the slip. If buyers still ask the same questions, add the answers to the product page before investing in automated chat replies.' },
    ],
    action: { href: '/en/#journey', label: 'See how buyers order from a shop link' },
  },
};
