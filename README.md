# G-Bone Apparel E-Commerce Platform

**Developer:** Junaid Ameer Khan ([jdseller44@gmail.com](mailto:jdseller44@gmail.com))

This project is a full-stack e-commerce application built with React, Node.js, Express, Firebase, and Stripe.

## 🚀 Quick Start (Local Development)

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (if not already present) with your Firebase and Stripe keys.
4. Start the backend server:
   ```bash
   npm start
   ```
   *The server will run on `http://localhost:5000`.*

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with your Firebase and Stripe publishable keys.
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The app will be available at `http://localhost:5173`.*

---

## 🌐 Hosting on Hostinger VPS (Guide)

To host this update on your Hostinger VPS, follow these steps:

### Prerequisites
- SSH access to your VPS.
- Node.js and npm installed on the VPS.
- PM2 (Process Manager) installed: `npm install -g pm2`
- Nginx installed for reverse proxy.

### Steps to Deploy

#### 1. Upload Code to VPS
You can use Git or SCP/FTP to upload the project folders to your VPS.

#### 2. Backend Deployment
1. Navigate to your project folder on the VPS.
2. Go to the backend directory: `cd backend`
3. Install production dependencies: `npm install --omit=dev`
4. Start the backend with PM2 to keep it running:
   ```bash
   pm2 start server.js --name "gbone-backend"
   ```

#### 3. Frontend Deployment (Build)
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Build the frontend for production:
   ```bash
   npm run build
   ```
   *This will create a `dist` folder.*
4. Use Nginx to serve the contents of the `dist` folder.

#### 4. Nginx Configuration (Example)
Configure Nginx to proxy requests to your backend and serve the frontend:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    # Frontend
    location / {
        root /path/to/your/GboneApperal/frontend/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 💳 Payment Integration
The project is currently configured with Stripe. 
- **Test Mode**: Use `pk_test_...` and `sk_test_...` keys for testing.
- **Live Mode**: Use `pk_live_...` and `sk_live_...` keys for real transactions.

> [!IMPORTANT]
> Always verify you are using **Test Keys** during development to avoid accidental charges.
