# Kunal Patil — Developer Portfolio (V5.0.2)

A bespoke, editorial, and dark-first personal developer portfolio built for **Kunal Patil** (BCA Developer | Software & Web Application Development). 

The portfolio is designed around the **ENGINEERING / 001** art direction—blending architectural typography, monospace telemetry, and bespoke project identity panels with an honest, evidence-based demonstration of real-world software engineering.

---

## Portfolio Architecture & Primary Sections

1. **01 — Hero (`#home`):** Cinematic introduction with headline, personal positioning, architectural specification canvas, and verified GitHub profile link.
2. **02 — Selected Work (`#work`):** Differentiated editorial showcase panels for the three approved core projects:
   - **ImperialStay ERP:** Luxury hospitality management and enterprise web application (React 18, Vite, Node.js, Express, MongoDB, JWT).
   - **Ledgexia:** Privacy-first, offline-capable personal finance application (HTML5, CSS3, Vanilla JS ESM, IndexedDB, Service Worker PWA).
   - **Smart Coaching Class Management System:** Real-world educational administrative system developed as a BCA Field Project for Agrawal Classes, Chalisgaon (HTML5, CSS3, Vanilla JS ESM, Firebase Auth, Cloud Firestore).
3. **03 — About Me (`#about`):** Concise narrative outlining academic coursework at Kavayitri Bahinabai Chaudhari North Maharashtra University (KBCNMU), engineering pillars, and developer dossier.
4. **04 — Technical Skills (`#skills`):** Evidence-based skills matrix categorized into 7 domains with explicit classification labels (*Hands-on*, *Academic Knowledge*, *Currently Learning*) and direct project correlations.
5. **05 — Engineering Journey (`#journey`):** Milestones covering BCA enrollment (2025–Present), Agrawal Classes field study, Amazon Developer Hackathon 2026 (ProjectPilot AI), and enterprise/PWA application development.
6. **06 — Contact (`#contact`):** Verified GitHub connection, graceful disabled states for unconfigured channels, and honest feedback from the client-side transmission form.

---

## Technical Foundation

- **Markup:** Semantic HTML5 with accessible dialog modals, ARIA labeling, and keyboard navigation.
- **Styling:** Vanilla CSS3 with modular architecture (`variables.css`, `base.css`, `layout.css`, `components.css`, `sections.css`, `animations.css`, `responsive.css`, `utilities.css`).
- **Logic:** Native JavaScript (ES Modules). Zero heavy frontend frameworks or build-step requirements.
- **Data Layers:** Centralized data modules (`data/projects.js`, `data/skills.js`, `data/site.js`).

---

## Project Verification & Evidence Matrix

| Project | Domain | Architecture | Verified Status |
| :--- | :--- | :--- | :--- |
| **ImperialStay ERP** | Hospitality / Enterprise | React 18, Vite, Express, MongoDB, JWT | Built (Frontend) / In Dev (Backend) |
| **Ledgexia** | FinTech / Personal Finance | Vanilla JS (ESM), IndexedDB, PWA | Project / Development (Offline-First) |
| **Smart Coaching Class** | Education / Field Project | Vanilla JS (ESM), Firebase Auth, Firestore | In Development (Agrawal Classes Field Study) |
| **ProjectPilot AI** *(Skills Evidence)* | Developer Tooling / Agent Ops | Node.js, Model Context Protocol, Zod | Amazon Developer Hackathon 2026 Entry |

*Note: ColorX and Creative Archive have been retired from the portfolio presentation to maintain a focused software engineering narrative.*

---

## Local Development & Testing

Since the application uses native JavaScript ES Modules (`<script type="module">`), it must be served over an HTTP server:

```bash
# Using Node.js
npx serve .

# Or using Python 3
python -m http.server 3000
```
Open `http://localhost:3000` in any modern web browser.
