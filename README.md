# 🌌 Oorvi Kulshreshtha — Portfolio

A space-themed personal portfolio showcasing my ML, Frontend, and AI projects.

🔗 **Live:** [oorvi-portfolio.vercel.app](https://oorvi-portfolio.vercel.app/)

---

## ✨ Features

- Animated starfield background with twinkling stars
- Floating planet with orbiting moon in hero
- Frosted glass navbar on scroll
- Tabbed project sections — ML · Frontend · AI/GenAI
- Hover animations on project and skill cards
- Fully responsive layout
- Deployed on Vercel

---

## 🗂️ Sections

| Section | What's inside |
|---|---|
| **Hero** | Name, tagline, CTA buttons, social links |
| **About** | Bio, CGPA, project count, graduation year |
| **Projects** | ML, Frontend, AI projects with live + GitHub links |
| **Skills** | Python, MERN, Scikit-learn, LLM APIs, and more |
| **Contact** | Email, LinkedIn, GitHub |

---

## 🛠️ Tech Stack

- **React.js** — component-based UI
- **CSS-in-JS** — inline styles + keyframe animations
- **Plus Jakarta Sans** — Google Fonts
- **Vercel** — deployment

---

## 🚀 Run Locally

```bash
git clone https://github.com/oorrvii/oorvi-portfolio.git
cd oorvi-portfolio
npm install
npm start
```

---

## 📁 Project Structure

```
oorvi-portfolio/
├── src/
│   └── App.js        ← entire portfolio lives here
├── public/
├── package.json
└── README.md
```

---

## 🔄 How to Update

**Add a new project** → open `src/App.js` and add to the relevant array:

```js
// ML projects
const ML_PROJECTS = [
  {
    title: "Your New Project",
    desc: "What it does.",
    tags: ["Tag1", "Tag2"],
    live: "https://your-live-link.com",
    github: "https://github.com/oorrvii/your-repo",
    accent: "#818cf8",
  },
  // ...existing projects
];
```

Then push to GitHub — Vercel auto-redeploys 🚀

```bash
git add .
git commit -m "added new project - your project name"
git push
```

---

## 👩‍💻 Author

**Oorvi Kulshreshtha** — B.Tech CSE, Hindustan College of Science & Technology (2028)

[GitHub](https://github.com/oorrvii) · [LinkedIn](https://www.linkedin.com/in/oorvi-kulshreshtha-a807a1313) · [Email](mailto:oorvikulshreshtha15@gmail.com)