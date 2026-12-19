// Comprehensive Study Guides, Code Snippets & Interview QA for Free Materials
export const STUDY_GUIDE_CATALOG = {
  default: {
    badge: 'Official Engineering Guide',
    pages: '24 Pages',
    chapters: [
      {
        title: '1. Executive Architectural Overview',
        summary: 'Core engineering concepts, industry best practices, and enterprise workflows.',
        content: `### Engineering Architecture & Industry Principles\n\nWhen developing software at enterprise scale, architecture precedes implementation. Whether deploying microservices or designing multi-tenant databases, maintaining clean separation of concerns and deterministic state transitions guarantees long-term maintainability.\n\nKey Tenets:\n- **Predictable Data Flow**: Ensure unidirectional state updates and immutable event logs.\n- **Defensive Error Handling**: Catch and report runtime anomalies before cascading failures occur.\n- **Security & Authorization**: Validate every request boundary against verified cryptographic tokens.`
      },
      {
        title: '2. Production Code Snippets & Schemas',
        summary: 'Real-world copyable implementation snippets.',
        codeLanguage: 'sql',
        code: `-- Production Audited Transaction Table Schema
CREATE TABLE transactions (
    id BIGSERIAL PRIMARY KEY,
    reference_no VARCHAR(64) UNIQUE NOT NULL,
    account_id BIGINT NOT NULL,
    amount NUMERIC(15, 2) NOT NULL CHECK (amount > 0),
    type VARCHAR(16) NOT NULL CHECK (type IN ('DEBIT', 'CREDIT')),
    status VARCHAR(20) DEFAULT 'PENDING',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_account ON transactions(account_id);
CREATE INDEX idx_transactions_created ON transactions(created_at DESC);`
      },
      {
        title: '3. Technical Interview Prep & Model Answers',
        summary: 'High-frequency interview questions with recruiter-approved responses.',
        qa: [
          {
            q: 'How do you prevent race conditions during high-concurrency balance updates?',
            a: 'Use database row-level locking (e.g., SELECT ... FOR UPDATE in PostgreSQL/MySQL within an atomic transaction) or implement optimistic locking using an integer version column.'
          },
          {
            q: 'What is the advantage of containerization over traditional VM deployment?',
            a: 'Containers share the host OS kernel and package only the application binaries and dependencies, leading to near-instant startup times (seconds vs minutes) and drastically lower RAM overhead.'
          }
        ]
      }
    ]
  },

  erp: {
    badge: 'Enterprise Architecture Handbook',
    pages: '42 Pages',
    chapters: [
      {
        title: '1. Multi-Tenant Database Architecture & Isolation Models',
        summary: 'Comparative analysis of single-tenant, schema-per-tenant, and shared-database with tenant_id.',
        content: `### Enterprise ERP Architecture & Relational Schema Design

In modern enterprise ERP systems (such as HiSoft ERP), multi-tenancy is the foundation of high-scale SaaS. 

#### The Three Multi-Tenancy Models:
1. **Shared Database, Shared Schema (Row-Level Security)**:
   - Lowest cloud hosting cost and easiest unified database migrations.
   - Requires every table to include a \`tenant_id\` column and strict global scope filters in ORM queries.
   - Recommended for high-volume SME and garment/accounting platforms.
2. **Shared Database, Separate Schemas (PostgreSQL Namespaces)**:
   - Stronger logical data boundary while sharing compute and buffer caches.
3. **Database-per-Tenant**:
   - Highest compliance and physical isolation; used by large banking and government ERP clients.`
      },
      {
        title: '2. Double-Entry Accounting Ledger Schema & SQL DDL',
        summary: 'Production-tested database structure for general ledger entries and audit trails.',
        codeLanguage: 'sql',
        code: `-- Production Double-Entry General Ledger Schema
CREATE TABLE general_ledger (
    entry_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id VARCHAR(32) NOT NULL,
    fiscal_year VARCHAR(10) NOT NULL,
    voucher_no VARCHAR(48) NOT NULL,
    account_code VARCHAR(32) NOT NULL,
    debit_amount NUMERIC(14, 2) DEFAULT 0.00,
    credit_amount NUMERIC(14, 2) DEFAULT 0.00,
    narration TEXT,
    posted_by_user_id BIGINT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_balanced_amounts CHECK (debit_amount >= 0 AND credit_amount >= 0)
);

-- Indexing for sub-second ledger reporting
CREATE INDEX idx_ledger_tenant_account ON general_ledger(tenant_id, account_code, created_at);`
      },
      {
        title: '3. Atomic Concurrency Control (Preventing Negative Stock)',
        summary: 'How to lock rows safely during simultaneous invoice dispatch operations.',
        codeLanguage: 'php',
        code: `// Laravel DB Transaction with Row-Level Lock
DB::transaction(function () use ($productId, $quantitySold, $tenantId) {
    // Acquire exclusive row lock
    $inventory = Inventory::where('tenant_id', $tenantId)
        ->where('product_id', $productId)
        ->lockForUpdate()
        ->firstOrFail();

    if ($inventory->stock_qty < $quantitySold) {
        throw new InsufficientStockException("Requested qty exceeds available physical inventory.");
    }

    $inventory->decrement('stock_qty', $quantitySold);

    // Record stock dispatch log
    StockDispatchLog::create([
        'tenant_id' => $tenantId,
        'product_id' => $productId,
        'quantity' => $quantitySold,
        'timestamp' => now()
    ]);
});`
      },
      {
        title: '4. Top 10 ERP & Full-Stack System Design Interview Questions',
        summary: 'Recruiter-curated interview questions asked at top product MNCs.',
        qa: [
          {
            q: 'Explain ACID properties in the context of an automated invoice billing process.',
            a: 'Atomicity ensures that either the invoice, ledger debit, and inventory deduction all save or none do. Consistency enforces schema rules like foreign keys and stock > 0. Isolation prevents concurrent orders from reading half-updated stock. Durability guarantees data survives server crashes through database WAL logs.'
          },
          {
            q: 'How do you handle pagination on tables with millions of invoice records?',
            a: 'Avoid OFFSET/LIMIT because OFFSET 500000 still scans 500,000 index entries. Instead, use keyset pagination (cursor pagination) using WHERE id < last_seen_id ORDER BY id DESC LIMIT 20.'
          },
          {
            q: 'What is the role of Redis caching in an enterprise ERP?',
            a: 'Redis caches master data that rarely mutates (tax rates, user roles, branch lists, system settings) with short TTLs to eliminate repeated heavy database queries.'
          }
        ]
      }
    ]
  },

  interview: {
    badge: 'Recruiter-Approved Prep Guide',
    pages: '36 Pages',
    chapters: [
      {
        title: '1. React 19 Core Questions & State Machines',
        summary: 'Essential questions covering React 19 Compiler, Server Components, and Actions.',
        qa: [
          {
            q: 'What is the primary architectural improvement in React 19 regarding re-renders?',
            a: 'React 19 introduces the React Compiler (forget-memo), which automatically memoizes values and component trees at compile time, eliminating the manual use of useMemo and useCallback.'
          },
          {
            q: 'Explain the difference between useActionState and standard useState.',
            a: 'useActionState handles async transitions natively, automatically tracking pending status, returned state payload, and error boundaries without requiring manual setLoading(true) flags.'
          },
          {
            q: 'What are optimistic updates and how do they improve perceived latency?',
            a: 'Optimistic updates render the anticipated successful UI state immediately upon user action before the HTTP response returns. If the API errors out, the state automatically rolls back.'
          }
        ]
      },
      {
        title: '2. Backend API Design & Security Questions',
        summary: 'Authentication, REST vs GraphQL, and JWT session handling.',
        qa: [
          {
            q: 'Why should JWTs not be stored in localStorage?',
            a: 'localStorage is vulnerable to Cross-Site Scripting (XSS) attacks. JWTs should be stored in secure HttpOnly SameSite=Strict cookies so JavaScript code cannot read them.'
          },
          {
            q: 'What is Idempotency in REST APIs and how is it implemented?',
            a: 'An idempotent endpoint can be called multiple times with the same input without changing the outcome beyond the initial call (e.g. GET, PUT, DELETE). For POST payment endpoints, an Idempotency-Key header is cached in Redis to reject duplicate charges.'
          }
        ]
      },
      {
        title: '3. Database & SQL Query Optimization',
        summary: 'Explain plans, B-Tree indexes, and N+1 query elimination.',
        qa: [
          {
            q: 'What is an N+1 query problem and how do you resolve it?',
            a: 'N+1 occurs when fetching a list of N parent records causes N individual queries to fetch child relationships. It is solved using Eager Loading (e.g., Eloquent "with()", TypeORM "relations", or SQL JOINs).'
          },
          {
            q: 'When should a compound index be used instead of single-column indexes?',
            a: 'When queries filter by multiple columns together (e.g. WHERE tenant_id = 5 AND status = "PAID"). The leftmost prefix rule applies, so the most selective column should come first.'
          }
        ]
      }
    ]
  },

  boilerplate: {
    badge: 'GitHub Starter Kit & Boilerplate',
    pages: 'Repo Structure',
    chapters: [
      {
        title: '1. Clean Architecture Monorepo Directory Tree',
        summary: 'Structured enterprise setup separating domain models, API adapters, and UI components.',
        content: `### Production Monorepo Structure

\`\`\`
├── frontend/
│   ├── src/
│   │   ├── api/            # Axios API client with interceptors
│   │   ├── components/     # Reusable UI component library
│   │   ├── hooks/          # Custom hooks (useAuth, useLocalStorage)
│   │   ├── pages/          # Route views (Dashboard, Billing, Inventory)
│   │   ├── store/          # Zustand global state slices
│   │   └── App.jsx         # React 19 router configuration
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── Http/Controllers/ # REST API resource controllers
│   │   ├── Models/           # Eloquent ORM entity classes
│   │   └── Services/         # Enterprise business logic layer
│   ├── routes/api.php        # Versioned API routes (/api/v1/...)
│   └── composer.json
└── docker-compose.yml        # One-command local container setup
\`\`\``
      },
      {
        title: '2. Production useAuth Custom Hook (React 19)',
        summary: 'Reusable authentication hook with automatic token refresh and role guards.',
        codeLanguage: 'javascript',
        code: `import { create } from 'zustand';
import api from '../api/axiosClient';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  checkSession: async () => {
    try {
      const res = await api.get('/user');
      set({ user: res.data, isAuthenticated: true, isLoading: false });
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  login: async (credentials) => {
    const res = await api.post('/login', credentials);
    set({ user: res.data.user, isAuthenticated: true });
    return res.data;
  },

  logout: async () => {
    await api.post('/logout');
    set({ user: null, isAuthenticated: false });
  }
}));`
      },
      {
        title: '3. Quickstart CLI Instructions',
        summary: 'Run this starter project in under 3 minutes.',
        codeLanguage: 'bash',
        code: `# 1. Clone starter code repository
git clone https://github.com/hisoft-academy/react19-enterprise-boilerplate.git
cd react19-enterprise-boilerplate

# 2. Install backend & run migrations
cd backend && composer install && cp .env.example .env
php artisan key:generate && php artisan migrate --seed

# 3. Launch frontend dev server
cd ../frontend && npm install
npm run dev
# Vite runs at http://localhost:5173`
      }
    ]
  },

  python: {
    badge: 'Python & AI Engineering Guide',
    pages: '30 Pages',
    chapters: [
      {
        title: '1. Vectorized Computing with NumPy & Pandas Chunking',
        summary: 'High-performance memory optimization for big data processing in Python 3.12.',
        content: `### Vectorized Math vs Python Loops

Traditional Python \`for\` loops operate on dynamic PyObject pointers, incurring massive CPU cache misses. Vectorized NumPy arrays use contiguous C-memory blocks with SIMD vector instructions, executing calculations 50x-100x faster.

#### Efficient CSV Processing (Chunking)
When loading 2GB+ enterprise transaction dumps, avoid \`pd.read_csv("giant.csv")\` which leads to Out-Of-Memory (OOM) crashes. Use chunking:`
      },
      {
        title: '2. Memory-Safe Chunking & Aggregation Code',
        summary: 'Production pattern for processing large invoice CSVs in batches.',
        codeLanguage: 'python',
        code: `import pandas as pd

def process_large_invoices(csv_path: str, chunk_size: int = 50_000):
    total_revenue = 0.0
    total_tax = 0.0

    # Stream chunks iteratively without loading full file into RAM
    for chunk in pd.read_csv(csv_path, chunksize=chunk_size):
        # Vectorized aggregation in C
        valid_invoices = chunk[chunk['status'] == 'CONFIRMED']
        total_revenue += valid_invoices['net_amount'].sum()
        total_tax += valid_invoices['tax_amount'].sum()

    return {
        'total_revenue': float(total_revenue),
        'total_tax': float(total_tax)
    }`
      },
      {
        title: '3. Top Python & AI System Interview Questions',
        summary: 'High-frequency Python architecture interview questions.',
        qa: [
          {
            q: 'Explain the Global Interpreter Lock (GIL) and how Python 3.13 addresses it.',
            a: 'The GIL is a mutex that prevents multiple native threads from executing Python bytecodes simultaneously. Python 3.13 introduces experimental free-threaded mode (PEP 703), allowing true multi-core CPU parallelism.'
          },
          {
            q: 'What is the mathematical concept behind Vector Embeddings in RAG systems?',
            a: 'Vector embeddings map text into high-dimensional geometric space (e.g. 1536 dimensions) where semantic similarity corresponds to cosine distance: cos(θ) = (A · B) / (||A|| ||B||).'
          }
        ]
      }
    ]
  },

  devops: {
    badge: 'DevOps & Cloud Handbook',
    pages: '25 Pages',
    chapters: [
      {
        title: '1. Production Linux Administration & Essential Commands',
        summary: 'Top 25 CLI utilities every cloud engineer uses daily.',
        content: `### Linux Cloud Administration Cheatsheet

- **Process & Resource Inspection**:
  - \`htop\` / \`glances\`: Real-time CPU, RAM, and per-process memory consumption.
  - \`journalctl -u nginx.service -f -n 100\`: Live tail of systemd service logs.
  - \`netstat -tulpn\` or \`ss -tulpn\`: Check active listening ports and bound socket PIDs.
- **Disk & Storage Analysis**:
  - \`df -h\`: Filesystem mount usage overview.
  - \`du -sh /var/log/* | sort -hr | head -n 10\`: Identify disk-hogging log files.`
      },
      {
        title: '2. Multi-Stage Dockerfile for 85% Smaller Images',
        summary: 'How to build tiny, secure production container images without compilers.',
        codeLanguage: 'dockerfile',
        code: `# Build Stage: Install dependencies and compile assets
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --silent
COPY . .
RUN npm run build

# Production Stage: Minimal Nginx image (under 25MB total size)
FROM nginx:alpine-slim
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]`
      },
      {
        title: '3. Top Cloud & DevOps Interview Questions',
        summary: 'Interview questions covering Kubernetes, CI/CD, and Zero-Downtime deployments.',
        qa: [
          {
            q: 'Explain the difference between Blue/Green and Canary deployments.',
            a: 'Blue/Green maintains two identical environments; 100% of traffic is switched simultaneously after smoke testing. Canary deployments gradually route a small fraction (e.g. 5%) of live traffic to the new version to monitor metrics before full rollout.'
          },
          {
            q: 'What is a Kubernetes Ingress Controller and why is it preferred over NodePort?',
            a: 'Ingress acts as a reverse proxy managing external HTTP/S routing to internal services with a single load balancer IP, providing SSL termination, path-based routing, and hostname routing without exposing high port numbers.'
          }
        ]
      }
    ]
  }
};

// Helper function to resolve appropriate study guide data
export function getGuideForMaterial(material) {
  if (!material) return STUDY_GUIDE_CATALOG.default;

  const title = (material.title || '').toLowerCase();
  const desc = (material.description || '').toLowerCase();

  if (title.includes('erp') || title.includes('schema') || desc.includes('database')) {
    return STUDY_GUIDE_CATALOG.erp;
  }
  if (title.includes('interview') || title.includes('questions') || desc.includes('recruiter')) {
    return STUDY_GUIDE_CATALOG.interview;
  }
  if (title.includes('boilerplate') || title.includes('starter') || material.type === 'source_code') {
    return STUDY_GUIDE_CATALOG.boilerplate;
  }
  if (title.includes('python') || title.includes('ocr') || title.includes('fastapi') || desc.includes('data engineering')) {
    return STUDY_GUIDE_CATALOG.python;
  }
  if (title.includes('linux') || title.includes('docker') || title.includes('devops') || desc.includes('cloud')) {
    return STUDY_GUIDE_CATALOG.devops;
  }

  return STUDY_GUIDE_CATALOG.erp;
}

// Helper function to generate clean downloadable markdown text
export function generateDownloadableMarkdown(material) {
  const guide = getGuideForMaterial(material);
  
  let md = `# ${material.title || 'HiSoft Technical Study Guide'}\n`;
  md += `Track: ${material.course_title || 'HiSoft Tech Academy'}\n`;
  md += `Published: October 2026 • 100% Free Open Educational Resource\n`;
  md += `Specification: ${material.file_size || '3.5 MB'} | Duration: ${material.duration || 'Comprehensive'}\n\n`;
  md += `---\n\n`;
  md += `## Abstract / Overview\n${material.description || ''}\n\n`;

  guide.chapters.forEach((ch, idx) => {
    md += `### Chapter ${idx + 1}: ${ch.title}\n`;
    if (ch.summary) md += `*${ch.summary}*\n\n`;
    if (ch.content) md += `${ch.content}\n\n`;
    if (ch.code) {
      md += `\`\`\`${ch.codeLanguage || 'text'}\n${ch.code}\n\`\`\`\n\n`;
    }
    if (ch.qa && ch.qa.length > 0) {
      md += `#### Key Interview Questions & Recruiter Answers\n\n`;
      ch.qa.forEach((item, qIdx) => {
        md += `**Q${qIdx + 1}: ${item.q}**\n\n`;
        md += `*Answer*: ${item.a}\n\n`;
      });
    }
    md += `---\n\n`;
  });

  md += `\n*Generated by HiSoft Tech Academy Free Open Knowledge Library*\n`;
  md += `*Visit https://hisofttech.com/training for full industrial programs with live mentors.*\n`;
  return md;
}

// Trigger direct browser download of the study guide markdown file
export function triggerStudyGuideDownload(material) {
  const content = generateDownloadableMarkdown(material);
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeFilename = (material.title || 'hisoft-study-guide')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 50);
  
  a.href = url;
  a.download = `${safeFilename}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
