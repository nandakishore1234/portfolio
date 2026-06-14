# Portfolio RAG Chatbot

A full-stack portfolio website with an AI chatbot powered by **Retrieval-Augmented Generation (RAG)**. Visitors can ask questions about your experience, skills, and projects. An admin dashboard lets you upload and manage knowledge-base documents (PDF, TXT, DOCX) with automatic vector indexing.

**Repository:** [github.com/nandakishore1234/portfolio](https://github.com/nandakishore1234/portfolio)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite, Tailwind CSS, React Router |
| Backend | FastAPI, SQLAlchemy |
| Vector DB | Qdrant |
| Embeddings | `all-MiniLM-L6-v2` (384-dim, via sentence-transformers) |
| LLM | Gemma via Ollama (`gemma3:4b`) |
| Database | PostgreSQL |
| Auth | JWT + bcrypt |

---

## Project Structure

```
portfolio/
├── README.md                          # This file
├── .gitignore                         # Root ignore rules (venv, .env, uploads, etc.)
│
├── portfolio/                         # React frontend (Vite)
│   ├── src/
│   │   ├── api/
│   │   │   ├── chatApi.js             # POST /chat
│   │   │   └── adminApi.js            # Admin login, upload, list, delete
│   │   ├── components/
│   │   │   ├── chat/
│   │   │   │   ├── AIChatCard.jsx     # Main chat UI on homepage
│   │   │   │   └── MessageBubble.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── FeaturedProject.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── CustomCursor.jsx
│   │   ├── config/
│   │   │   └── api.js                 # API base URL (VITE_API_URL)
│   │   ├── data/
│   │   │   └── services.js            # Static services content
│   │   ├── hooks/
│   │   │   └── useChat.js             # Chat state + API calls
│   │   ├── pages/
│   │   │   ├── Home.jsx               # Portfolio + chat (/)
│   │   │   ├── AdminLogin.jsx           # /admin/login
│   │   │   └── AdminDashboard.jsx     # /admin (JWT protected)
│   │   ├── utils/
│   │   │   └── session.js             # Chat session ID helper
│   │   ├── App.jsx                    # React Router routes
│   │   └── main.jsx
│   ├── package.json
│   └── .env                           # VITE_API_URL (not committed)
│
└── rag-chatbot/                       # FastAPI backend
    ├── app/
    │   ├── auth/
    │   │   ├── jwt.py                 # Token create/decode
    │   │   ├── password.py            # bcrypt hash/verify
    │   │   └── dependencies.py        # get_current_admin guard
    │   ├── routes/
    │   │   ├── chat.py                # POST /chat
    │   │   └── admin.py               # /admin/* endpoints
    │   ├── services/
    │   │   ├── loader.py              # Load PDF, TXT, DOCX
    │   │   ├── embeddings.py          # Text → vectors
    │   │   ├── vectorstore.py         # Qdrant CRUD + search
    │   │   ├── ingest_service.py      # Chunk → embed → upsert
    │   │   ├── llm.py                 # Ollama/Gemma answer generation
    │   │   └── rag.py                 # Full RAG pipeline
    │   ├── models/
    │   │   └── schemas.py             # Pydantic request/response models
    │   ├── config.py                  # Env-based settings
    │   ├── database.py                # PostgreSQL models + init
    │   └── main.py                    # FastAPI app entry point
    ├── scripts/
    │   ├── create_admin.py            # Create admin user (interactive)
    │   └── ingest.py                  # CLI ingest for a single PDF
    ├── data/
    │   └── uploads/                   # Uploaded documents (contents gitignored)
    │       └── .gitkeep               # Keeps folder in repo without files
    ├── requirements.txt
    ├── venv/                          # Python virtual env (gitignored)
    ├── qdrant_storage/                # Local Qdrant data (gitignored)
    └── .env                           # Secrets & config (not committed)
```

---

## How RAG Works

### Ingest (setup — when documents are uploaded)

```
Document (PDF/TXT/DOCX)
    → loader.py          (extract text)
    → chunk_text()       (500 chars, 50 overlap)
    → embeddings.py      (all-MiniLM-L6-v2 → 384-dim vectors)
    → vectorstore.py     (upsert to Qdrant collection "portfolio")
```

### Chat (runtime — when a user asks a question)

```
User question
    → embeddings.py      (question → vector)
    → vectorstore.py     (search top-K similar chunks in Qdrant)
    → llm.py             (Gemma + context → answer)
    → chat.py            (save to PostgreSQL + return response)
```

### Data stores

| Store | Purpose |
|-------|---------|
| **Qdrant** | Vector embeddings for semantic search |
| **PostgreSQL** | Chat history, admin users, document metadata |
| **Disk** (`data/uploads/`) | Original uploaded files |

---

## Prerequisites

Install and run these before starting the app:

1. **Python 3.10+**
2. **Node.js 18+**
3. **PostgreSQL** (local or remote)
4. **Qdrant** (Docker recommended)
5. **Ollama** with Gemma model

```bash
# Qdrant (Docker)
docker run -p 6333:6333 -p 6334:6334 qdrant/qdrant

# Ollama + model
ollama pull gemma3:4b
```

Create a PostgreSQL database (example name: `portfolio`).

---

## Backend Setup

```bash
cd rag-chatbot

# Virtual environment
python -m venv venv
source venv/bin/activate        # Linux/macOS
# venv\Scripts\activate         # Windows

pip install -r requirements.txt
```

Create `rag-chatbot/.env`:

```env
QDRANT_HOST=localhost
QDRANT_PORT=6333
QDRANT_COLLECTION=portfolio

DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/portfolio

EMBEDDING_MODEL=all-MiniLM-L6-v2

OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=gemma3:4b

CHUNK_SIZE=500
CHUNK_OVERLAP=50
TOP_K=4

JWT_SECRET=your-long-random-secret-key
JWT_ALGORITHM=HS256
JWT_EXPIRE_MINUTES=1440
UPLOAD_DIR=data/uploads
```

> **Note:** If your database password contains special characters (e.g. `@`), URL-encode them in `DATABASE_URL` (`@` → `%40`).

Create an admin user:

```bash
python scripts/create_admin.py
```

Start the API server:

```bash
uvicorn app.main:app --reload --port 8000
```

Health check: [http://localhost:8000/health](http://localhost:8000/health)

API docs: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## Frontend Setup

```bash
cd portfolio
npm install
```

Create `portfolio/.env`:

```env
VITE_API_URL=http://localhost:8000
```

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

| Route | Page |
|-------|------|
| `/` | Portfolio homepage + AI chat |
| `/admin/login` | Admin login |
| `/admin` | Document upload & management |

---

## API Endpoints

### Public

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Server health check |
| `POST` | `/chat` | RAG chat (no auth required) |

**Chat request body:**

```json
{
  "message": "What is your experience with React?",
  "session_id": "abc-123"
}
```

### Admin (JWT required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/admin/login` | Get JWT token |
| `GET` | `/admin/documents` | List uploaded documents |
| `POST` | `/admin/documents` | Upload file (PDF/TXT/DOCX) + auto-index |
| `DELETE` | `/admin/documents/{id}` | Delete file, DB record, and Qdrant vectors |

**Login request:**

```json
{
  "username": "your_admin_username",
  "password": "your_password"
}
```

Use the returned token in subsequent requests:

```
Authorization: Bearer <access_token>
```

---

## Admin Dashboard

1. Go to `/admin/login` and sign in with your admin credentials.
2. Upload PDF, TXT, or DOCX files containing portfolio/resume content.
3. Each upload is automatically:
   - Saved to `rag-chatbot/data/uploads/`
   - Recorded in PostgreSQL (`documents` table)
   - Chunked, embedded, and stored in Qdrant
4. Delete a document to remove it from disk, database, and vector store.

---

## Database Tables

| Table | Columns (key fields) |
|-------|----------------------|
| `chat_messages` | `session_id`, `role` (user/assistant), `content`, `created_at` |
| `admin_users` | `username`, `password_hash`, `is_active` |
| `documents` | `filename`, `file_path`, `file_type`, `chunk_count`, `created_at` |

Tables are created automatically on server startup via `init_db()`.

---

## Scripts

### `scripts/create_admin.py`

Interactive script to create the first admin user:

```bash
cd rag-chatbot
python scripts/create_admin.py
```

### `scripts/ingest.py`

CLI tool to ingest a single PDF (`data/Resume.pdf`) into Qdrant without the admin UI. Useful for initial setup or testing.

---

## Configuration Reference

| Variable | Default | Description |
|----------|---------|-------------|
| `CHUNK_SIZE` | `500` | Characters per text chunk |
| `CHUNK_OVERLAP` | `50` | Overlap between chunks |
| `TOP_K` | `4` | Number of chunks retrieved per question |
| `OLLAMA_MODEL` | — | Ollama model name (e.g. `gemma3:4b`) |
| `QDRANT_COLLECTION` | `portfolio` | Qdrant collection name |
| `UPLOAD_DIR` | `data/uploads` | Where uploaded files are stored |
| `JWT_EXPIRE_MINUTES` | `1440` | Token expiry (24 hours) |

---

## What Is Gitignored

These are **never** pushed to GitHub (see root `.gitignore`):

| Path | Reason |
|------|--------|
| `rag-chatbot/venv/` | Python virtual environment |
| `**/.env` | Secrets (DB password, JWT secret) |
| `rag-chatbot/qdrant_storage/` | Local vector DB data |
| `rag-chatbot/data/uploads/*` | Personal uploaded documents |
| `portfolio/node_modules/` | Node dependencies |
| `portfolio/dist/` | Build output |

The `data/uploads/` **folder** is kept in the repo via `.gitkeep`; only the files inside are ignored.

---

## Development Tips

- **First run:** Upload at least one document via the admin dashboard before testing chat.
- **Slow LLM on CPU:** `gemma3:4b` is a good balance; larger models are slower without a GPU.
- **Better answers:** Include explicit facts in your knowledge-base doc (total years of experience, contact details, etc.) — the LLM is instructed not to calculate dates on its own.
- **CORS:** Backend allows `http://localhost:5173` (Vite dev server). Update `main.py` for production origins.

---

## Running Everything (Quick Reference)

```bash
# Terminal 1 — Qdrant
docker run -p 6333:6333 qdrant/qdrant

# Terminal 2 — Backend
cd rag-chatbot && source venv/bin/activate
uvicorn app.main:app --reload --port 8000

# Terminal 3 — Frontend
cd portfolio && npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

---

## Author

**Nandakishore** — [GitHub](https://github.com/nandakishore1234)
