# 🚀 Nethmi Umesha – Professional Multi-Language Web Portfolio

A high-performance, modern, enterprise-grade developer portfolio engineered for **Nethmi Umesha**, Associate Software Engineer & Full-Stack Developer.

This repository provides full-stack implementations in **Python 3** and **PHP 8**, alongside modern **Tailwind CSS & JavaScript**, completely configured for **100% FREE cloud hosting**.

---

## 🌟 Available Implementations

| Technology | Entry File | Local Run Command | Best Free Host |
| :--- | :--- | :--- | :--- |
| **Python 3** (REST API & Web Server) | [`app.py`](file:///D:/portfolio/app.py) | `python app.py` | **Vercel** / **Render** / **PythonAnywhere** |
| **PHP 8** (Dynamic Template & API) | [`index.php`](file:///D:/portfolio/index.php) | `php -S localhost:8000` | **InfinityFree** / **Render** |
| **Static / JAMstack** | [`index.html`](file:///D:/portfolio/index.html) | Double-click or `python -m http.server 3000` | **GitHub Pages** / **Vercel** / **Netlify** |

All implementations share the structured data stored in [`data/portfolio_data.json`](file:///D:/portfolio/data/portfolio_data.json).

---

## 🛠️ How to Run Locally

### 1. Python 3 (Pure Standard Library - No Dependencies Needed)
```powershell
python app.py
```
- Open `http://localhost:5000` in your browser.
- REST endpoints available:
  - `GET /api/profile` - Profile information
  - `GET /api/projects` - List of all projects (supports `?category=fintech`)
  - `POST /api/contact` - Saves messages to `data/messages.json`
  - `GET /download-cv` - Direct PDF resume download

### 2. PHP 8 (Built-in Server)
```powershell
php -S localhost:8000
```
- Open `http://localhost:8000/index.php` in your browser.

---

## ☁️ Step-by-Step 100% FREE Hosting Guide

Here are the top free hosting providers tested and pre-configured for this project:

### 🥇 Option 1: Vercel (Recommended - Fastest & 100% Free Forever)
*Best for Python Serverless or Static Web with instant global CDN and custom domain support.*

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "feat: complete multi-language portfolio"
   git remote add origin https://github.com/hewageumesha/portfolio.git
   git branch -M main
   git push -u origin main
   ```
2. Go to **[vercel.com](https://vercel.com)** and sign up / sign in with your GitHub account.
3. Click **"Add New" > "Project"** and select your `portfolio` repository.
4. Click **"Deploy"**. The included [`vercel.json`](file:///D:/portfolio/vercel.json) automatically configures the Python serverless runtime and static files.
5. Your portfolio is instantly live with a free `*.vercel.app` domain and free SSL!

---

### 🥈 Option 2: Render.com (100% Free Python Web Service)
*Best if you want a dedicated Python web service running 24/7.*

1. Push your repository to GitHub (same as above).
2. Go to **[render.com](https://render.com)** and sign up for a free account.
3. Click **"New +" > "Web Service"** and connect your GitHub repository.
4. Configure:
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt` (or leave empty)
   - **Start Command**: `python app.py`
5. Click **"Create Web Service"**. Render will deploy it on a free URL (e.g. `nethmi-umesha.onrender.com`).

---

### 🥉 Option 3: GitHub Pages (100% Free Forever - Zero Setup)
*Best for lightning-fast loading under your personal developer URL (`hewageumesha.github.io`).*

1. Create a repository on GitHub named `portfolio` or `hewageumesha.github.io`.
2. Push your code:
   ```bash
   git push -u origin main
   ```
3. In your GitHub repository:
   - Go to **Settings** > **Pages**
   - Under **Build and deployment > Branch**, choose `main` and root `/`
   - Click **Save**
4. Your website will be live in ~60 seconds at `https://hewageumesha.github.io/portfolio`!

---

### 🌐 Option 4: InfinityFree (100% Free for PHP & MySQL)
*Best if you want to deploy the PHP version (`index.php`).*

1. Register at **[infinityfree.net](https://www.infinityfree.com/)** (100% free, no credit card).
2. Create a free account/subdomain.
3. Open the **Online File Manager** and open the `htdocs` directory.
4. Upload all files from this folder (`index.php`, `css/`, `js/`, `assets/`, `data/`).
5. Your PHP portfolio is live immediately!

---

## 📁 Repository Structure

```text
d:\portfolio\
├── app.py                       # Python 3 Web Server & REST API
├── index.php                    # Dynamic PHP 8 Portfolio Template
├── index.html                   # Static HTML5 / Tailwind Web App
├── vercel.json                  # Vercel Zero-Config deployment
├── Procfile                     # Render / Railway deployment
├── requirements.txt             # Python dependencies
├── api/
│   ├── index.py                 # Vercel Serverless Python entrypoint
│   └── contact.php              # PHP Contact form API handler
├── data/
│   ├── portfolio_data.json      # Single source of truth for all data
│   └── messages.json            # Contact messages received
├── css/
│   └── style.css                # Glassmorphism & responsive styles
├── js/
│   └── main.js                  # Modals, filtering, theme toggle, API handler
└── assets/
    └── Nethmi_Umesha_CV.pdf     # Optimized PDF CV
```

---

## 🔒 Confidential / Owner Private Mode (Discreet Access)

To document sensitive enterprise projects, testing logs, or client-confidential work without exposing them to public recruiters or casual visitors:

### How Visitors See It:
* Visitors see **only your public projects and public experience**.
* There are **no lock icons, no admin buttons, and no password hints**, so visitors will never suspect anything is hidden.

### How You Unlock It:
* **Option A (Secret URL)**: Visit your portfolio with `?secret=umesha2026` (or `?key=umesha2026`). The key disappears automatically from the browser address bar once loaded.
* **Option B (Secret Shortcut)**: Press `Ctrl + Shift + U` anywhere on the page, or **triple-click** on **"Nethmi Umesha"** in the footer copyright. Enter your passcode (`umesha2026`).
* Once unlocked, your browser remembers your session in `localStorage`.
* To lock it again, click **"Owner Mode Active (Click to Lock)"** in the footer.

### How to Add, Edit, and Delete (2 Easy Ways):

#### 🖱️ Way 1: Visual Buttons on Your Screen (No Coding Needed!)
When Owner Mode is unlocked (`?secret=umesha2026`):
* **To ADD**: Click **`[ ＋ Add Project / Details (Editor) ]`** at the top of the Projects grid, or **`[ ＋ Add System (Editor) ]`** in the Experience section. Fill in the form and click **Add to Portfolio**.
* **To EDIT**: Click the **`[ ✏️ Edit ]`** button directly on any private card. The form opens pre-filled with that item's details. Edit anything and click **Save Changes**.
* **To DELETE**: Click the **`[ 🗑️ Delete ]`** button on any card. Confirm the prompt and the card is removed immediately.

#### 📄 Way 2: Direct File Editing
Open [`data/private_data.json`](file:///D:/portfolio/data/private_data.json):
* **Add**: Paste a new JSON object into `"privateProjects"` or `"privateExperiences"`.
* **Edit**: Change any text, title, technology, or description inside the JSON object.
* **Delete**: Delete the `{ ... }` block of that project from `"privateProjects"`.

---

## 👤 Profile Summary

- **Name**: Nethmi Umesha
- **Role**: Associate Software Engineer
- **Alma Mater**: University of Ruhuna (BICT Hons, GPA 3.15)
- **Enterprise Experience**: Epic Technology Group (Fullstack Developer Intern - POS Team)
- **Email**: [n.u.m.hewage@gmail.com](mailto:n.u.m.hewage@gmail.com)
- **Phone**: [074 027 8183](tel:+94740278183)
- **GitHub**: [github.com/hewageumesha](https://github.com/hewageumesha)
- **LinkedIn**: [linkedin.com/in/nethmiumesha](https://www.linkedin.com/in/nethmiumesha)
