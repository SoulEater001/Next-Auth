# 🔐 Authentication System – Next.js

  

This is a **full-stack authentication project** built with **Next.js App Router**, supporting:

  

- ✅ Google OAuth (via NextAuth/Auth.js)

- ✅ Email & Password authentication (JWT-based)

- ✅ Secure HttpOnly cookies

- ✅ MongoDB Atlas for user storage

- ✅ shadcn/ui for modern UI components

- ✅ pnpm as the package manager

  

---

  

## 🚀 Features

  

- 🔑 Google Sign-In (OAuth 2.0)

- 📧 Email & Password Registration/Login

- 🔐 JWT stored in HttpOnly cookies

- 🧠 Secure password hashing with bcrypt

- 🗄 MongoDB Atlas integration

- 🔄 Session handling (OAuth + JWT)

- 🔔 Toast notifications (success & error)

- 🔒 Protected routes (Dashboard)

- 🎨 Clean UI using shadcn/ui + Tailwind CSS

  

---

  

## 🧱 Tech Stack

  

- **Framework**: Next.js (App Router)

- **Auth (OAuth)**: NextAuth / Auth.js

- **Custom Auth**: JWT + HttpOnly cookies

- **Database**: MongoDB Atlas

- **UI**: shadcn/ui + Tailwind CSS

- **Package Manager**: pnpm

- **Language**: TypeScript

  

---

## 📁 Project Structure

src/

├─ app/

│ ├─ login/

│ ├─ register/

│ ├─ dashboard/

│ ├─ api/

│ │ └─ auth/

│ │ ├─ login/

│ │ ├─ register/

│ │ └─ [...nextauth]/

│ └─ layout.tsx

├─ components/

│ └─ ui/ (shadcn components)

├─ lib/

│ ├─ db.ts

│ └─ auth.ts

└─ models/

   └─ User.ts

  

---

## ⚙️ Environment Variables

  

Create a `.env.local` file in the root:

  

```env

# NextAuth

NEXTAUTH_URL=http://localhost:3000

NEXTAUTH_SECRET=your-random-secret

  

# Google OAuth

GOOGLE_CLIENT_ID=your-google-client-id

GOOGLE_CLIENT_SECRET=your-google-client-secret

  

# MongoDB

MONGODB_URI=your-mongodb-atlas-uri

  

# JWT (Email/Password Auth)

JWT_SECRET=your-jwt-secret

  

🧑‍💻 Getting Started (pnpm)

```

  

```bash
1️⃣ Install dependencies
pnpm install

1️⃣ Install dependencies
pnpm dev

Open 👉 http://localhost:3000
```

## 🔐 Authentication Flow
### Email & Password
Register → MongoDB (hashed password)
Login → JWT issued → HttpOnly cookie
Dashboard → JWT verified (server-side)
Logout → Cookie deleted

### Google OAuth
Login → Google → NextAuth callback
Session cookie created
Dashboard access granted
Logout → Session destroyed

## 🔔 Notifications

- ✅ Login success / failure
    
- ✅ Registration success / failure
    
- ✅ Logout success
    
- ✅ Validation errors
    

All handled via **shadcn/ui toast system**.

## 🛡 Security Practices Used

- HttpOnly cookies (prevents XSS)
    
- Password hashing (bcrypt)
    
- SameSite cookies (CSRF protection)
    
- Server-side session validation
    
- OAuth 2.0 best practices
## 📚 Learn More

- Next.js App Router
    
- OAuth 2.0 & Google Sign-In
    
- JWT vs Session-based authentication
    
- Secure cookie handling
## 🧑‍🎓 Author

Built as a **learning-focused authentication system** demonstrating **real-world auth patterns** in Next.js.