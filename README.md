<!-- Initial Next.js and Tailwind setup completed -->
## Comprehensive project documentation added
# Payment Gateway UI

A fully functional, production-ready payment gateway frontend built with **Next.js 16** (App Router), **TypeScript**, **React 19**, and **Zustand**. This project demonstrates clean component architecture, real-time form validation, comprehensive error handling, and a complete payment lifecycle with retry logic.

**No third-party payment SDKs used** — the gateway behavior is simulated server-side using a mock Next.js Route Handler.

## 🎯 Project Overview

This assignment implements a mid-level payment gateway UI that showcases:
- **Clean Architecture**: Modular components, utility functions, and custom hooks
- **Real-World UX**: Payment lifecycle states, retry logic, transaction history persistence
- **TypeScript Excellence**: Strict mode, no `any` types, comprehensive type definitions
- **Accessibility**: WCAG-compliant form inputs, error messaging, focus management
- **Responsive Design**: Works seamlessly on mobile (375px) and desktop (1280px)

## ✨ Features Implemented

### Payment Form
- **Real-time Validation**: Errors appear per field as the user types or on blur
- **Card Number Formatting**: Auto-formats with spaces every 4 digits (4-4-4-4 standard, 4-6-5 for Amex)
- **Card Type Detection**: Automatically detects Visa, Mastercard, or Amex and displays a badge
- **Expiry Validation**: Rejects past dates, MM/YY format
- **CVV Validation**: 3 digits standard, 4 digits for Amex
- **Currency Support**: INR and USD selectors
- **Disabled Submit**: Button disabled until form is fully valid

### Card Preview
- Live card preview that updates as user types
- Beautiful gradient backgrounds specific to card type
- Displays card number (with bullet points for missing digits), cardholder name, and expiry
- Chip and card type badges

### Payment Lifecycle
- **Idle**: Initial form state
- **Processing**: 2-second processing state with animated loader
- **Success**: Confirmation screen with transaction details
- **Failed**: Error screen with reason and retry option
- **Timeout**: Specific timeout handling with 6-second AbortController signal

### Gateway Simulation
Mock API at `/api/pay` returns:
- **60%**: Success response
- **25%**: Failure with reason (e.g., "Insufficient funds", "Card declined")
- **15%**: Timeout after 8 seconds (frontend cancels after 6 seconds)

### Retry Logic
- Maximum 3 retries per transaction
- Attempt counter displayed to user
- Reuses transaction ID across retries (idempotency)
- After 3 failed attempts, retry is disabled with final failure message

### Transaction History
- Persistent localStorage storage using Zustand middleware
- Shows transaction ID (truncated), amount, currency, status, and timestamp
- Click any transaction to view full details including failure reason and attempt count
- Survives page refreshes

### Idempotency
- Unique transaction ID generated per payment using `crypto.randomUUID()`
- Passed to every retry request
- Prevents duplicate entries in history

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── pay/route.ts         # Mock gateway (60% success, 25% fail, 15% timeout)
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Main payment UI
│   └── globals.css              # Tailwind directives
├── components/
│   ├── CardInput.tsx            # Payment form with real-time validation
│   ├── CardPreview.tsx          # Live card display
│   ├── StatusScreen.tsx         # Payment state UI (processing/success/failed)
│   └── TransactionHistory.tsx   # Persistent transaction list
├── hooks/
│   └── usePayment.ts            # Payment submission logic, retry handling, AbortController
├── store/
│   └── paymentStore.ts          # Zustand store with localStorage persistence
├── types/
│   └── index.ts                 # TypeScript interfaces (CardDetails, PaymentPayload, etc.)
└── utils/
    ├── cardDetection.ts         # Visa/Mastercard/Amex detection
    ├── formatting.ts            # Card number & expiry formatting
    └── validation.ts            # Field-level validation functions
```

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| UI Framework | React 19 |
| State Management | Zustand 5 |
| Styling | Tailwind CSS 4 |
| Linting | ESLint 9 |

## 📋 Assumptions Made

1. **Mock Gateway Percentages**: 60% success, 25% failure, 15% timeout (8-second delay) — chosen to simulate realistic failure scenarios
2. **localStorage Persistence**: Transaction history persists via browser localStorage; no backend database
3. **Client-Side Validation Only**: All validation happens on frontend; real systems would validate server-side too
4. **Retry Cancellation**: Frontend timeout is 6 seconds while mock gateway delays 8 seconds (tests AbortController)
5. **No Card Encryption**: Card details are passed in plain JSON (this is a learning project, not production-safe)
6. **Random Failure Reasons**: Selected from a predefined list to simulate different decline scenarios
7. **Single Currency per Request**: Amount is submitted with a single currency (real systems support multi-currency)
8. **No Rate Limiting**: Retry attempts are only limited client-side (real systems rate-limit server-side)

## 🔐 Security Considerations

This is an educational project. **Do NOT use in production** without:
- ✅ PCI DSS compliance hardening
- ✅ Backend encryption of card data
- ✅ Server-side request validation
- ✅ Rate limiting and fraud detection
- ✅ CORS and CSRF protection
- ✅ HTTPS enforcement
- ✅ Audit logging
- ✅ Secure key management

## 📈 What Could Be Improved (Given More Time)

### Backend Enhancements
- Server-side request validation (prevent tampering)
- Fraud detection algorithms (velocity checks, geographic anomalies)
- Rate limiting per IP/merchant
- Database persistence (PostgreSQL, MongoDB)
- Email receipts/notifications
- Webhook integration for payment notifications
- Audit logging and analytics
- Real payment processor integration (Stripe, Razorpay test mode)

### Frontend Enhancements
- Unit tests for validation and formatting utilities
- E2E tests for complete payment flow (Cypress, Playwright)
- Dark mode toggle
- Multi-language support (i18n)
- Progressive Web App (PWA) features
- Biometric payment option
- SavedCard / Wallet feature
- Advanced error analytics
- Payment method splitting (pay ₹500 with Card, ₹200 with Wallet)

### DevOps & Monitoring
- CI/CD pipeline (GitHub Actions, GitLab CI)
- Monitoring & alerting (Sentry, DataDog)
- Performance profiling
- Load testing
- Blue-green deployment strategy

### UX Improvements
- 3D Secure (3DS) / 2FA flow
- Tokenization for recurring payments
- Subscription management
- Invoice generation (PDF)
- Payment analytics dashboard
- A/B testing for checkout optimization

## 🏗️ Code Quality Highlights

✅ **TypeScript**: Strict mode enabled, comprehensive types, zero `any` usage  
✅ **Error Handling**: Network errors separated from API failures, AbortController for timeouts  
✅ **Accessibility**: ARIA labels, error associations, focus management, live regions  
✅ **Separation of Concerns**: Business logic in hooks/utils, not in JSX  
✅ **Responsive Design**: Mobile-first, tested 375px–1280px viewports  
✅ **State Management**: Zustand with middleware, no prop drilling  
✅ **Form Validation**: Field-level, real-time, touched state tracking  

## 📝 Git Commit Strategy

This project follows meaningful commit messages, one per completed section:
- `feat: add payment form with real-time validation`
- `feat: add card detection and formatting`
- `feat: add card preview component`
- `feat: implement payment lifecycle states`
- `feat: add gateway simulation API route`
- `feat: implement retry logic with attempt tracking`
- `feat: add transaction history with localStorage`
- `feat: add accessibility features`
- `docs: update README`

## 🧪 Testing the Frontend

### Test Cards (Simulated)
- **Any 16-digit number starting with 4**: Visa
- **Any 16-digit number starting with 5**: Mastercard
- **Any 15-digit number starting with 3**: Amex

Example: `4242 4242 4242 4242`

### Test Scenarios
1. **Success Flow**: All fields valid → Submit → See success screen
2. **Retry Flow**: Submit → Fail → Retry up to 3 times
3. **Timeout Flow**: Submit → Wait 6+ seconds → See timeout screen
4. **History**: Refresh page → Transaction history persists

## 📄 License

MIT — Feel free to use this for learning and portfolio purposes.

## 🤝 Contributing

This is an assignment project. Feel free to fork and improve!

---

**Built with ❤️ using Next.js, React, and TypeScript**
