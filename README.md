# My Website Design — Interior Design Company Website

A full-stack interior design company website built with:
- **Backend:** Python + Django + Django REST Framework
- **Frontend:** React.js with React Router
- **Database:** SQLite (development) — easy to switch to PostgreSQL for production
- **Design:** Dark luxury palette (Obsidian, Charcoal, Bronze)

---

## Project Structure

```
interior_design/
├── backend/                  ← Django REST API
│   ├── config/               ← Django settings, URLs, WSGI
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── api/                  ← All models, views, serializers
│   │   ├── models.py         ← Service, Project, Testimonial, Blog, Enquiry
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── management/
│   │       └── commands/
│   │           └── seed_data.py   ← Sample data loader
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/                 ← React App
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js            ← All routes defined here
    │   ├── index.js
    │   ├── index.css         ← Global dark luxury styles
    │   ├── components/
    │   │   ├── Navbar.jsx + .css
    │   │   └── Footer.jsx + .css
    │   ├── pages/
    │   │   ├── Home.jsx + .css        ← Hero, Stats, Projects, Services, Testimonials, Blog, CTA
    │   │   ├── Portfolio.jsx + .css   ← Filterable project grid
    │   │   ├── ProjectDetail.jsx      ← Full project page with gallery
    │   │   ├── Services.jsx + .css    ← Grouped service cards
    │   │   ├── About.jsx + .css       ← Story, Values, Team
    │   │   ├── Journal.jsx + .css     ← Blog listing with tag filters
    │   │   ├── BlogDetail.jsx + .css  ← Full article page
    │   │   └── Contact.jsx + .css     ← Enquiry form → Django API
    │   ├── hooks/
    │   │   └── useFetch.js   ← Reusable data fetching hook
    │   └── utils/
    │       └── api.js        ← All axios API calls
    └── package.json
```

---

## REST API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/services/` | List all services (filter: `?featured=true&category=residential`) |
| GET | `/api/services/<id>/` | Single service detail |
| GET | `/api/projects/` | List all projects (filter: `?style=luxury&room_type=living&featured=true`) |
| GET | `/api/projects/<id>/` | Single project with images |
| GET | `/api/testimonials/` | List testimonials (filter: `?featured=true`) |
| GET | `/api/blog/` | List blog posts (filter: `?tag=trends`) |
| GET | `/api/blog/<slug>/` | Single blog post |
| POST | `/api/enquiry/` | Submit contact form |
| GET | `/api/stats/` | Dashboard stats |

---

## Step-by-Step Setup

### Prerequisites

Make sure these are installed on your computer:
- Python 3.10 or higher → https://python.org
- Node.js 18 or higher → https://nodejs.org
- Git (optional) → https://git-scm.com

---

### STEP 1 — Set Up the Django Backend

Open a terminal / command prompt and run:

```bash
# 1. Navigate into the backend folder
cd interior_design/backend

# 2. Create a Python virtual environment
python -m venv venv

# 3. Activate it
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# 4. Install all Python dependencies
pip install -r requirements.txt

# 5. Run database migrations (creates the SQLite database)
python manage.py migrate

# 6. Load sample data (services, projects, testimonials, blog posts)
python manage.py seed_data

# 7. Create an admin user (so you can access /admin)
python manage.py createsuperuser
# Enter: username, email, password when prompted

# 8. Start the Django server
python manage.py runserver
```

Django will now be running at: **http://localhost:8000**
Django Admin panel: **http://localhost:8000/admin**

---

### STEP 2 — Set Up the React Frontend

Open a **NEW** terminal window (keep the Django terminal running), then:

```bash
# 1. Navigate into the frontend folder
cd interior_design/frontend

# 2. Install all Node.js packages
npm install

# 3. Start the React development server
npm start
```

React will now be running at: **http://localhost:3000**

Your browser will open automatically. You'll see the full website!

---

### STEP 3 — Verify Everything Works

Open your browser and check these URLs:

| URL | What you should see |
|-----|---------------------|
| http://localhost:3000 | Home page with hero, services, projects |
| http://localhost:3000/portfolio | Portfolio grid with filters |
| http://localhost:3000/services | All services grouped by category |
| http://localhost:3000/about | About page with team and values |
| http://localhost:3000/journal | Blog listing page |
| http://localhost:3000/contact | Contact form (submits to Django) |
| http://localhost:8000/api/projects/ | Raw JSON from Django API |
| http://localhost:8000/admin | Django admin panel |

---

## Managing Content via Django Admin

Go to **http://localhost:8000/admin** and log in with your superuser credentials.

From here you can:
- **Add/edit Services** — title, description, category, price, icon
- **Add/edit Projects** — with cover image, gallery photos, location, style
- **Add/edit Testimonials** — client name, message, rating, photo
- **Add/edit Blog Posts** — full article content, cover image, tags
- **View Enquiries** — all contact form submissions, update their status

---

## Customising the Website

### Change Company Name
- `frontend/public/index.html` — update `<title>` tag
- `frontend/src/components/Navbar.jsx` — update logo text
- `frontend/src/components/Footer.jsx` — update name and address

### Change Contact Details
Edit `frontend/src/pages/Contact.jsx` and `frontend/src/components/Footer.jsx`:
- Email address
- Phone number
- Physical address

### Change Colours
Edit `frontend/src/index.css` — the `:root` variables at the top:
```css
--bronze: #a0723a;        /* Main accent */
--bronze-light: #c49b5e;  /* Lighter accent */
--obsidian: #0a0a0a;      /* Background */
--charcoal: #1a1a1a;      /* Card background */
```

### Add a Real Project with Images
1. Go to http://localhost:8000/admin
2. Click **Projects → Add Project**
3. Fill in all fields and upload a cover image
4. Save the project, then click **Add Image** to add gallery photos

---

## Production Deployment

When ready to go live:

**Backend (Django):**
```bash
# In settings.py, change:
DEBUG = False
ALLOWED_HOSTS = ['yourdomain.com']
SECRET_KEY = 'use-a-real-secret-key'

# Collect static files
python manage.py collectstatic

# Use PostgreSQL instead of SQLite (recommended)
# Install: pip install psycopg2-binary
# Update DATABASES in settings.py
```

**Frontend (React):**
```bash
# Build for production
npm run build

# The 'build' folder contains your optimised static files
# Upload to Netlify, Vercel, or serve via Django's static files
```

**Recommended Hosting:**
- Backend: Railway.app, Render.com, or a VPS (DigitalOcean)
- Frontend: Vercel or Netlify (free)
- Database: PostgreSQL on Supabase (free tier) or Railway

---

## Tech Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Backend API | Python 3 + Django 4.2 | REST API, admin, database |
| API Framework | Django REST Framework | Serialization, endpoints |
| CORS | django-cors-headers | Allows React to call Django |
| Frontend | React 18 + React Router 6 | Single-page application |
| HTTP Client | Axios | API calls from React |
| Fonts | Google Fonts (Cormorant Garamond + Inter + Montserrat) | Typography |
| Database | SQLite → PostgreSQL | Data storage |
| Images | Pillow + Django Media | Image uploads |

---

Built for: My Website Design — Interior Design Studio, Madurai, Tamil Nadu
