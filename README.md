# Codesoft - Soluciones Tecnológicas

## 🚀 Quick Start (Windows)

### 1. Install Dependencies
```powershell
npm install
npm run install:all
```

### 2. Setup Database
- Install MySQL
- Create `codesoft_db`
- Run schema SQL (if provided)
- Copy `backend/.env.example` → `backend/.env` (edit DB creds)

### 3. Development
```powershell
# Full stack (recommended)
npm run dev

# Or separate terminals:
# T1: cd backend && npm run dev  (API: http://localhost:5000)
# T2: cd frontend && npm run dev (SPA: http://localhost:3000)
```

### 4. Test
- Frontend: http://localhost:3000/ ✅ Home loads
- Backend: http://localhost:5000/health ✅ OK
- Backend root: http://localhost:5000/ → redirects to frontend
- API: http://localhost:5000/api/test ✅ Endpoints list

## API Endpoints
- `/health` - Status
- `/api/admin/*` - Admin panel
- `/api/message` - Contact form  
- `/api/services` - Services data

## Production
```bash
cd backend && npm start
# Serve frontend/dist with nginx/apache
```

