# EduBroadcast — Content Broadcasting System

A frontend for an educational content broadcasting platform. Teachers upload subject-based content, principals approve or reject it, and students view live broadcast content from a public page — no login required.

---

## Tech Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **React Hook Form + Zod**
- **Radix UI** (shadcn-style components)
- **Axios**

---

## Prerequisites

- **Node.js** v18.17 or higher
- **npm** v9+
- **Git**

---

## Setup

```bash
# 1. Clone the repository
git clone https://github.com/sushilkrg/content-broadcasting-system-frontend.git

# 2. Move into the project
cd content-broadcasting-system-frontend

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to the login page.

---

## Demo Credentials

| Role      | Email              | Password     |
| --------- | ------------------ | ------------ |
| Teacher   | teacher@demo.com   | teacher123   |
| Teacher 2 | priya@demo.com     | teacher123   |
| Principal | principal@demo.com | principal123 |

---

## Routes

| Route                    | Access    | Description                       |
| ------------------------ | --------- | --------------------------------- |
| `/login`                 | Public    | Login for all roles               |
| `/teacher/dashboard`     | Teacher   | Stats + recent content            |
| `/teacher/upload`        | Teacher   | Upload content with scheduling    |
| `/teacher/my-content`    | Teacher   | View own uploads + status         |
| `/principal/dashboard`   | Principal | Stats + recent submissions        |
| `/principal/approvals`   | Principal | Approve or reject pending content |
| `/principal/all-content` | Principal | All content with search & filters |
| `/live/[teacherId]`      | Public    | Live broadcast — no login needed  |

---

## Live Page

```
http://localhost:3000/live/teacher-1
http://localhost:3000/live/teacher-2
```

Auto-refreshes every 30 seconds. Shows only currently active approved content.
