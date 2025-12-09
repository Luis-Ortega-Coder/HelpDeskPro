# HelpDeskPro

## Description

HelpDeskPro is an internal web application built with **Next.js** and **TypeScript** to efficiently manage technical support tickets. It centralizes ticket, user, and comment information, allows prioritization, tracks ticket status, and sends automated email notifications. The system separates views and permissions between **clients** and **agents**, implements role-based authentication, and ensures ticket traceability via an intuitive dashboard.

---

# HelpDeskPro - Frontend

### Installation & Running

```bash
npm install
npm run dev
Ensure backend environment variables and MySQL database are running.

bash
Copiar código
npm run seed
This command creates test users:

Agent: agent@example.com / agent123

Client: client@example.com / client123

Login using the test credentials above.

HelpDeskPro - Backend (MySQL)
Requirements
Node.js 18+

MySQL

(Optional) Mailtrap for email testing

Steps
Clone the repository.

Copy .env.local with your DB and email configuration.

Run the SQL schema located at sql/schema.sql in your MySQL to create tables.

Install dependencies:

bash
Copiar código
npm install
Seed the database with test users:

bash
Copiar código
npm run seed
Creates:

client@example.com / client123

agent@example.com / agent123

Start the Next.js application:

bash
Copiar código
npm run dev
Backend API runs in the App Router.

Run cron jobs for reminders (optional):

bash
Copiar código
npm run cron
Or in another terminal:

bash
Copiar código
node scripts/cron.js
Test Users
Client: client@example.com / client123

Agent: agent@example.com / agent123

Main Features
1. Ticket Management
Create tickets with title, description, priority, and optional agent assignment.

Edit tickets: change status, priority, and assign an agent.

Close tickets.

List and filter tickets by status and priority.

Clients see only their tickets.

Agents see all tickets.

2. User Management and Role-Based Authentication
Login with credential validation.

Roles: client and agent.

Redirect users to the appropriate dashboard after login.

Protect routes based on role.

Centralized session management using Context API.

3. Ticket Comments
Each ticket has a thread of comments.

Clients and agents can add comments according to their permissions.

Comments are displayed in chronological order on the ticket detail view.

4. Reusable UI Components
Strongly-typed components: Button, Badge, Card.

Integrate Badge and Button inside each ticket card.

Ticket cards show title, status, priority, creation date, and action buttons.

5. API and Services
RESTful API in Next.js (/api/tickets, /api/comments, /api/auth/login, /api/auth/register).

Ticket operations: GET, POST, PUT/PATCH.

Comment operations: GET and POST.

Axios services to consume the API in client/agent dashboards.

6. Email Notifications
Automatic emails sent when a ticket is created, commented, or closed.

Centralized email service in lib/mailer.ts.

7. Error Handling and Validations
Form validation using Zod (validators.ts).

Errors handled via try/catch.

Clear messages for success and failure.

Role-based authorization enforced.

Project Structure
css
Copiar código
project/
├── package.json
├── tsconfig.json
├── next.config.mjs
├── .env.local
├── public/
├── prisma/ (NO used — ignore)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   └── login/route.ts
│   │   │   ├── tickets/
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/route.ts
│   │   │   └── comments/
│   │   │       ├── route.ts
│   │   │       └── [ticketId]/route.ts
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── (client)/page.tsx
│   │   ├── (agent)/page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── Card.tsx
│   │   └── ticket/
│   │       ├── TicketCard.tsx
│   │       └── NewTicketForm.tsx
│   ├── context/AuthContext.tsx
│   ├── lib/
│   │   ├── apiClient.ts
│   │   ├── db.ts
│   │   └── mailer.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   └── ticket.service.ts
│   └── utils/
│       ├── types.ts
│       └── validators.ts
└── scripts/
    └── cron.ts
Coder Information
Name: Sebastian Pereira

Clan: Macondor

Email: sebasperemald04@gmail.com

ID Document: None