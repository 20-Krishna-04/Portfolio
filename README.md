# Krishna Dhamdhere — Personal Portfolio

A high-contrast, dark-mode engineering portfolio built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed with an obsidian & emerald/cyan telemetry aesthetic (`#09090B` · `#121216` · `#10B981` · `#06B6D4`), crisp typography (`Space Grotesk`, `Inter`, `JetBrains Mono`), and centralized data management.

## ✨ Highlights

- **Live Telemetry Bar & Glass Navbar** — System status indicator, location coordinates (`Pune, India`), `KD.` monogram, numbered navigation links, and mobile menu.
- **Split Hero + Telemetry Card** — Editorial introduction, **View Selected Work**, **Download CV**, GitHub/LinkedIn links, one-click email copy with toast notification, and a live telemetry bento card.
- **Infinite Marquee Ticker** — Smooth scrolling engineering focus strip.
- **Filterable Featured Projects Bento Grid** — Category tabs (`All`, `Data Analytics & AI`, `Full-Stack & QA`) with interactive cards opening a slide-over **Case Study Drawer**.
- **Additional Builds Archive** — Compact 2×2 grid highlighting experiments, tools, and game development work.
- **4-Column Technical Stack Matrix** — Organized across Data Analytics & BI, AI & Machine Learning, Full-Stack Engineering, and Testing & Tools.
- **Experience, Education & Certifications Timeline** — Clean career and academic history.
- **Interactive Portfolio Chatbot** — Local zero-API-key assistant (`Krishna`) answering questions about projects, skills, experience, education, and contact info.

## 🚀 Featured Projects

| Project | Focus | Links |
| :--- | :--- | :--- |
| **Smart Dash — BI Platform** | React, Node.js, Express, MySQL, Firebase | [GitHub](https://github.com/20-Krishna-04/Smart-BI) |
| **Eminence — Fleet Logistics** | Full-Stack, React, Node.js, TypeScript, QA (160+ tests) | [Live Demo](https://eminence-five.vercel.app) · [GitHub](https://github.com/20-Krishna-04/Eminence) |
| **Tomato Leaf Disease Detection** | Python, TensorFlow, Keras, CNN, MobileNetV2 | [GitHub Profile](https://github.com/20-Krishna-04) |
| **Sentiment Analysis & NLP Pipeline** | Python, NLP, TextBlob, Pandas, EDA | [GitHub](https://github.com/20-Krishna-04/Sentiment-Analysis) |
| **Shree Food — Cloud Kitchen Platform** | Next.js, TypeScript, Supabase, Razorpay/UPI, Analytics | [Live Demo](https://shree-food.onrender.com) · [GitHub](https://github.com/20-Krishna-04/shree-food) |

## 🛠️ Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Motion:** Framer Motion
- **Icons:** Lucide React
- **Linting:** Oxlint

## 📁 Project Structure

```text
├── public/
│   └── Krishna_Dhamdhere_Resume.pdf  # Place your resume PDF here
├── src/
│   ├── components/                   # Modular UI sections & drawers
│   ├── data/
│   │   └── portfolio.ts              # Centralized profile, projects & timeline data
│   ├── App.tsx
│   ├── index.css                     # Theme tokens, glows & marquee keyframes
│   └── main.tsx
├── index.html
└── package.json
```

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```

## ✏️ Customization

All personal details, projects, tech stack items, experience, education, certifications, and links live in [`src/data/portfolio.ts`](src/data/portfolio.ts). To enable the **Download CV** button, place your PDF at:

```text
public/Krishna_Dhamdhere_Resume.pdf
```

## 📬 Contact

- **Email:** krishnadhamdhere.despu.cse@gmail.com
- **Phone:** +91 9322872997
- **GitHub:** [github.com/20-Krishna-04](https://github.com/20-Krishna-04)
- **LinkedIn:** [linkedin.com/in/krishna-dhamdhere-73a993272](https://www.linkedin.com/in/krishna-dhamdhere-73a993272)
