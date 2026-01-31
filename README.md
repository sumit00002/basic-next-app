# 🔐 SecureAuth - Complete Authentication System

A modern, secure, and feature-rich authentication system built with **Next.js 15**, **MongoDB**, and **TypeScript**. Production-ready with email verification, password reset, and role-based access control.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?style=flat-square&logo=mongodb)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

---

## ✨ Features

### 🔒 **Authentication & Security**
- JWT-based authentication with HttpOnly cookies
- Secure password hashing with bcrypt (10 salt rounds)
- Email verification system with token expiration
- Forgot password / Reset password flow
- Protected routes with Next.js middleware
- Role-based access control (Admin/User)

### 📧 **Email System**
- Automated verification emails
- Password reset emails
- Gmail SMTP integration
- Beautiful HTML email templates
- Token-based verification (1-hour expiry)

### 🎨 **User Interface**
- Modern, responsive design with Tailwind CSS
- Dark-themed landing page
- Toast notifications for better UX
- Loading states and animations
- Mobile-friendly components

### 📱 **Pages & Features**
- **Landing Page** - Hero, Features, Testimonials, CTA
- **Authentication** - Login, Signup, Logout
- **Dashboard** - User stats, quick actions, activity log
- **Profile** - View own profile & other users by ID
- **Settings** - Update profile, change password
- **Email Verification** - Verify email with token
- **Password Reset** - Forgot password flow

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB database (local or Atlas)
- Gmail account for SMTP

### Installation

1. **Clone the repository**
```bash
   git clone https://github.com/yourusername/secure-auth.git
   cd secure-auth
```

2. **Install dependencies**
```bash
   npm install
```

3. **Environment Variables**
   
   Create a `.env` file in the root directory:
```env
   # MongoDB
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database

   # JWT Secret (generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
   TOKEN_SECRET=your_super_secret_key_here

   # Domain
   DOMAIN=http://localhost:3000

   # Gmail SMTP
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=your-16-char-app-password

   # Environment
   NODE_ENV=development
```

4. **Setup Gmail App Password**
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Enable 2-Step Verification
   - Search "App Passwords"
   - Generate password for "Mail" → "Other (Custom)"
   - Copy 16-character password to `.env`

5. **Run the development server**
```bash
   npm run dev
```

6. **Open your browser**
```
   http://localhost:3000
```

---

## 📂 Project Structure
```
secure-auth/
├── app/
│   ├── api/
│   │   └── users/
│   │       ├── signup/route.ts
│   │       ├── login/route.ts
│   │       ├── logout/route.ts
│   │       ├── me/route.ts
│   │       ├── update/route.ts
│   │       ├── verify-email/route.ts
│   │       ├── send-verification/route.ts
│   │       ├── forgot-password/route.ts
│   │       └── reset-password/route.ts
│   ├── components/
│   │   ├── landing/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── CTA.tsx
│   │   │   └── Footer.tsx
│   │   └── Toaster.tsx
│   ├── dashboard/page.tsx
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   ├── profile/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── settings/page.tsx
│   ├── verify-email/page.tsx
│   ├── forgot-password/page.tsx
│   ├── reset-password/page.tsx
│   └── page.tsx
├── dbConfig/
│   └── dbConfig.ts
├── helpers/
│   └── mailer.ts
├── models/
│   └── userModel.js
├── middleware.ts
├── .env
└── package.json
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 15** | React framework with App Router |
| **TypeScript** | Type-safe JavaScript |
| **MongoDB** | NoSQL database |
| **Mongoose** | MongoDB ODM |
| **Tailwind CSS** | Utility-first CSS |
| **JWT** | JSON Web Tokens |
| **bcryptjs** | Password hashing |
| **Nodemailer** | Email sending |
| **React Hot Toast** | Toast notifications |
| **Lucide React** | Icon library |

---

## 📋 API Endpoints

### Authentication
```
POST   /api/users/signup           - Create new user
POST   /api/users/login            - Login user
GET    /api/users/logout           - Logout user
GET    /api/users/me               - Get current user
PUT    /api/users/update           - Update user profile/password
```

### Email Verification
```
POST   /api/users/send-verification  - Send verification email
POST   /api/users/verify-email       - Verify email with token
```

### Password Reset
```
POST   /api/users/forgot-password    - Send reset password email
POST   /api/users/reset-password     - Reset password with token
```

---

## 🔐 Security Features

- ✅ Passwords hashed with bcrypt (10 rounds)
- ✅ JWT tokens stored in HttpOnly cookies
- ✅ CSRF protection with SameSite cookies
- ✅ Route protection with middleware
- ✅ Email verification required
- ✅ Token expiration (1 hour for emails, 1 day for JWT)
- ✅ Input validation and sanitization
- ✅ Secure password reset flow

---

## 🎨 Screenshots

### Landing Page
![Landing Page](./screenshots/landing.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Login
![Login](./screenshots/login.png)

---

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGO_URI` | MongoDB connection string | ✅ |
| `TOKEN_SECRET` | JWT secret key (32+ chars) | ✅ |
| `DOMAIN` | App domain (e.g., http://localhost:3000) | ✅ |
| `GMAIL_USER` | Gmail email address | ✅ |
| `GMAIL_APP_PASSWORD` | Gmail app password (16 chars) | ✅ |
| `NODE_ENV` | Environment (development/production) | ⚠️ |

---

## 🚦 Usage

### Creating a New User
1. Navigate to `/signup`
2. Fill in name, email, and password
3. Check email for verification link
4. Click link to verify account
5. Login at `/login`

### Resetting Password
1. Click "Forgot password?" on login
2. Enter your email
3. Check email for reset link
4. Click link and enter new password
5. Login with new credentials

### Accessing Dashboard
1. Login to your account
2. Automatically redirected to `/dashboard`
3. View stats, profile, and quick actions
4. Update settings at `/settings`

---

## 🧪 Testing
```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Test Accounts
Create your own test account via signup, or use:
- Email: `test@example.com`
- Password: `password123`

---

## 🔄 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
- **Railway**: `railway up`
- **Render**: Connect GitHub repo
- **DigitalOcean**: Use App Platform

---

## 📦 NPM Scripts
```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [Tailwind CSS](https://tailwindcss.com)
- [React Hot Toast](https://react-hot-toast.com)

---

## 📞 Support

For support, email your.email@example.com or open an issue on GitHub.

---

## 🗺️ Roadmap

- [ ] Two-Factor Authentication (2FA)
- [ ] Profile Picture Upload
- [ ] Admin Panel
- [ ] Activity Logging
- [ ] Dark Mode Toggle
- [ ] OAuth (Google, GitHub)
- [ ] Rate Limiting

---

<div align="center">
  <p>Made with ❤️ using Next.js</p>
  <p>⭐ Star this repo if you found it helpful!</p>
</div>
```

---

## Create `LICENSE` file:
```
MIT License

Copyright (c) 2025 Your Name

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Optional: Create `.gitignore` (if not exists):
```
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env
.env*.local

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts