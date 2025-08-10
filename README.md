# Authentication Template

A modern authentication system built with Next.js 15, TypeScript, and SCSS Modules.

## Features

- ✅ **Modern Authentication Flow**: Login with phone number validation
- ✅ **Persian Number Support**: Accepts both Persian (۰-۹) and English (0-9) digits
- ✅ **Server-Side Rendering**: Full SSR support with server-side cookies
- ✅ **Responsive Design**: Mobile-first approach with SCSS Modules
- ✅ **Type Safety**: Complete TypeScript coverage
- ✅ **Form Validation**: Zod schema validation with react-hook-form
- ✅ **Reusable Components**: Modular UI components with forwardRef
- ✅ **Secure Cookie Management**: HTTP-only cookies with Server Actions
- ✅ **No Client-Side Dependencies**: Pure Next.js solution without external cookie libraries

## Tech Stack

- **Framework**: Next.js 15.4.6 (App Router)
- **Language**: TypeScript
- **Styling**: SCSS Modules with nesting support
- **Form Handling**: React Hook Form + Zod validation
- **Authentication**: Server-side cookies with next/headers
- **UI Components**: Custom reusable components
- **Server Actions**: For secure cookie management

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd auth-template
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication page
│   ├── dashboard/         # Dashboard page
│   ├── globals.scss       # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page (redirects)
├── components/            # Reusable UI components
│   └── ui/
│       ├── Button.tsx     # Button component
│       ├── Button.module.scss
│       ├── Input.tsx      # Input component
│       └── Input.module.scss
├── contexts/              # React contexts
│   └── AuthContext.tsx    # Authentication context
├── lib/                   # Utility functions
│   ├── auth.ts           # Client-side auth utilities
│   ├── server-actions.ts # Server Actions for cookie management
│   ├── server-auth.ts    # Server-side auth utilities
│   └── validation.ts     # Zod validation schemas
├── types/                 # TypeScript type definitions
│   └── auth.ts           # Authentication types
└── middleware.ts          # Next.js middleware
```

## Authentication Flow

1. **Login Page** (`/auth`):
   - Phone number input with Persian/English number support
   - Zod validation for 11-digit Iranian mobile numbers
   - Fetches random user data from RandomUser API
   - Uses Server Actions to store user data in secure HTTP-only cookies

2. **Dashboard Page** (`/dashboard`):
   - Server-side authentication check
   - Displays user information and profile picture
   - Logout functionality with Server Actions
   - Automatic redirect to auth if not authenticated

3. **Middleware**:
   - Handles route protection
   - Redirects unauthenticated users to auth page
   - Redirects authenticated users away from auth page

## Key Features

### Persian Number Support
The phone number validation accepts both Persian and English digits:
- `09123456789` (English)
- `۰۹۱۲۳۴۵۶۷۸۹` (Persian)
- `۰۹123456789` (Mixed)

### Server-Side Rendering
- Authentication state is available on both client and server
- No hydration mismatches
- SEO-friendly pages
- Initial user state passed from server to client

### Security
- HTTP-only cookies for authentication (not accessible via JavaScript)
- Secure cookie options in production
- SameSite strict policy
- Server Actions for secure cookie management

### Responsive Design
- Mobile-first approach
- SCSS Modules with proper nesting
- Modern UI with smooth animations

## API Integration

The app integrates with the [RandomUser API](https://randomuser.me/) to fetch user data:
- Endpoint: `https://randomuser.me/api/?results=1&nat=us`
- Returns random user information for demonstration

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- TypeScript strict mode enabled
- ESLint with Next.js configuration
- Prettier formatting
- SCSS Modules for styling

## Deployment

The app can be deployed to any platform that supports Next.js:

- **Vercel** (recommended)
- **Netlify**
- **Railway**
- **Docker**

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
