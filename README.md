# E-Shop E-commerce Website

A modern e-commerce website built with Next.js, featuring product browsing, cart functionality, and secure payment processing with Stripe.

## Features

- **Product Catalog**: Browse and search products with filtering and sorting options
- **Shopping Cart**: Add, remove, and update items in your cart
- **Product Details**: View detailed product information with features
- **Checkout Process**: Secure payment processing with Stripe
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean and intuitive user interface

## Tech Stack

- Next.js
- React
- Tailwind CSS
- Stripe for payment processing
- React Icons

## Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn

### Installation

1. Clone the repository or set up the project files
2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory with your Stripe keys:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_publishable_key_here
STRIPE_SECRET_KEY=your_secret_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open your browser to [http://localhost:3000](http://localhost:3000)

## Stripe Setup

To use the payment functionality:

1. Sign up for a [Stripe account](https://dashboard.stripe.com/register)
2. Get your API keys from the [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
3. Add your publishable key as `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` and your secret key as `STRIPE_SECRET_KEY` in your `.env.local` file

## Project Structure

```
├── pages/                  # Next.js pages
│   ├── index.js           # Home page
│   ├── products.js        # Products listing page
│   ├── product/[id].js    # Product detail page
│   ├── cart.js            # Shopping cart page
│   ├── checkout.js        # Checkout page
│   ├── order-success.js   # Order confirmation page
│   └── api/               # API routes
│       ├── create-checkout-session.js
│       └── create-payment-intent.js
├── components/            # React components
│   ├── cart/              # Cart related components
│   ├── layout/            # Layout components (Header, etc.)
│   └── ui/                # UI components
├── styles/                # CSS styles
│   └── globals.css        # Global styles
├── public/                # Static assets
├── package.json           # Project dependencies
└── README.md
```

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_publishable_key_here
STRIPE_SECRET_KEY=your_secret_key_here
```

## Development

For development, run:

```bash
npm run dev
```

For production build:

```bash
npm run build
npm start
```

## Payment Flow

1. User adds products to cart
2. User proceeds to checkout
3. Checkout form collects user information
4. API creates a Stripe checkout session
5. User is redirected to Stripe's secure payment page
6. Upon successful payment, user is redirected to order confirmation page

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.