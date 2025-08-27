# Student RMS Project

This is a **Student Resource Management System (RMS)** built using **HTML, JavaScript, Tailwind CSS, and Firebase**. It allows students and admins to manage resources efficiently through dashboards and authentication.

---

## Folder Structure

student-rms/
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── node_modules/
└── src/
    ├── firebase/
    │   └── config.js
    ├── pages/
    │   ├── admin-dashboard.html
    │   ├── admin.js
    │   ├── login.html
    │   ├── login.js
    │   ├── student-dashboard.html
    │   └── student.js
    └── styles/
        └── tailwind.css

---

## How to Run

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd student-rms

2. **Install dependencies**

    npm install

3. **Start the development server (for Tailwind CSS and HTML)**

    npm run dev

4. **Open the project**

    Open index.html in your browser, or use a local server to view the project.

## Test User Account

To test the application, you can use the following account:

- **Email:** test@user.com
- **Password:** 123456

> This account is for demo/testing purposes only. You can create your own accounts in the Authentication section of Firebase if needed.


Notes

Ensure you configure your own Firebase project and update src/firebase/config.js with your credentials for authentication and Firestore.

node_modules/ is ignored; dependencies are managed through package.json.