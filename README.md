Healthcare Management System

A digital platform designed to securely manage student healthcare records, streamline documentation, and improve accessibility within educational institutes.

Project Progress (50% Completed)
At this stage, we have implemented:

✅ User Authentication – Secure login/signup using JWT-based authentication.

✅ Student Dashboard – View medical history, prescriptions, and past treatments.

✅ Health Record Storage – Backend API to store & retrieve medical records.

✅ Automated Leave Documentation – System generates medical certificates and leave requests.

✅ Appointment Booking System – Initial setup for scheduling doctor appointments.

✅ Basic UI/UX – Web & mobile interfaces designed using React.js and Flutter.

Tech Stack

🖥 Frontend: React.js (Web), Flutter (Mobile)

🗄 Backend: Node.js with Express.js

💾 Database: MongoDB

🔐 Authentication: JWT & bcrypt

📡 Notifications: Twilio / Firebase Cloud Messaging

☁ Cloud Storage: AWS S3 (for medical reports & prescriptions)

Run with Docker

1. Copy `.env.example` to `.env`. Set `MONGODB_URI` to your MongoDB Atlas connection string, plus `SECRET`, `GROQ_API_KEY`, and the Cloudinary credentials used for uploads.
2. Start the application:

```sh
docker compose up --build
```

Open <http://localhost:3000>. The application and its session store both use the MongoDB Atlas database configured by `MONGODB_URI`. The Compose configuration turns payments and map display/geocoding off.

For local Node.js development, install Node.js 20, set `MONGODB_URI` to your MongoDB Atlas connection string in `.env`, then run `npm install` and `npm start`.

Payments remain unavailable while `PAYMENTS_ENABLED=false`. Map display and signup geocoding remain unavailable while `MAP_ENABLED=false`.

Current Limitations & Next Steps
🔹 Pending Features: Appointment confirmation, advanced filtering, and notifications, document generation.

🔹 Next Focus: Enhancing UI, securing data with encryption, and integrating email/SMS notifications.

This guide ensures the organizers can set up and test the project easily. Let me know if you need any refinements! 🚀
