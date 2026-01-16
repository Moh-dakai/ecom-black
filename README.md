# EcomBlack 🛒

A modern, full-stack e-commerce application built with Next.js, featuring user authentication, product management, shopping cart functionality, and secure payment processing.

## ✨ Features

- **User Authentication**: Secure login and signup with Supabase Auth
- **Product Management**: Admin dashboard for adding, editing, and managing products
- **Shopping Cart**: Persistent cart functionality with local storage
- **Payment Integration**: Secure payments powered by Paystack
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Image Upload**: Cloud-based image storage for product photos
- **Real-time Updates**: Live product inventory and order management
- **Type Safety**: Full TypeScript implementation

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Backend**: Supabase (Database & Authentication)
- **Payments**: Paystack
- **Deployment**: Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun
- Supabase account
- Paystack account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ecom-black
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Environment Setup**

   Create a `.env.local` file in the root directory:

   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   # Paystack Configuration
   NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=your_paystack_public_key
   PAYSTACK_SECRET_KEY=your_paystack_secret_key
   ```

4. **Database Setup**

   - Create a new Supabase project
   - Run the SQL migrations in `supabase/migrations/` (if any)
   - Configure authentication settings in Supabase dashboard

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
ecom-black/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── admin/          # Admin dashboard
│   │   ├── api/            # API routes
│   │   ├── cart/           # Shopping cart page
│   │   ├── checkout/       # Checkout process
│   │   ├── login/          # Authentication
│   │   ├── product/        # Product detail pages
│   │   └── signup/         # User registration
│   ├── components/         # Reusable React components
│   │   ├── AdminGuard.tsx  # Admin route protection
│   │   ├── Header.tsx      # Site navigation
│   │   ├── Footer.tsx      # Site footer
│   │   ├── ProductCard.tsx # Product display
│   │   └── ImageUpload.tsx # File upload component
│   └── lib/                # Utility functions & configurations
│       ├── supabase.ts     # Supabase client
│       ├── AuthContext.tsx # Authentication context
│       ├── CartContext.tsx # Shopping cart context
│       └── types.ts        # TypeScript type definitions
├── public/                 # Static assets
└── middleware.ts           # Next.js middleware
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Manual Deployment

```bash
npm run build
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📌 License Notice
This project is proprietary and shared publicly for portfolio and
evaluation purposes only. Unauthorized use, reproduction, or
distribution is prohibited.

## 📧 Support

For support, email support@ecomblack.com or join our Discord community.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Supabase](https://supabase.com/) - Backend-as-a-Service
- [Paystack](https://paystack.com/) - Payment processing
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vercel](https://vercel.com/) - Deployment platform
