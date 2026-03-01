'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'

const README_CONTENT = `# 👋 ¡Hola, soy Ervin Castro!
🚀 Desarrollador Web3 | Solidity & TypeScript | Explorando la blockchain

---

## Sobre mí

Hi! I'm **Ervin Castro Perez**, a passionate software developer and blockchain enthusiast from Colombia. My journey in tech started with a curiosity for how things work, leading me to explore programming, blockchain technology, and web development.

I am currently focused on mastering blockchain development, particularly creating innovative solutions using smart contracts and decentralized technologies. I believe blockchain has the potential to transform industries by providing transparency, security, and trust.

When I'm not coding, I enjoy learning about physics and improving my English to connect with a global community of developers. My ultimate goal is to combine my technical skills and creativity to develop impactful projects that solve real-world problems.

---

## 🛠 Tech Stack

![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?style=flat&logo=ethereum&logoColor=white)
![Solidity](https://img.shields.io/badge/Solidity-363636?style=flat&logo=solidity&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![Ubuntu](https://img.shields.io/badge/Ubuntu-E95420?style=flat&logo=ubuntu&logoColor=white)

---

## 📊 GitHub Stats

![ervcdev's GitHub Stats](https://github-readme-stats.vercel.app/api?username=ervcdev&show_icons=true&theme=radical)
![Top Langs](https://github-readme-stats.vercel.app/api/top-langs/?username=ervcdev&layout=compact&theme=radical)

---

## 🎬 En acción

<img src="https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif" width="300" alt="coding cat gif" />
<img src="https://media.giphy.com/media/qgQUggAC3Pfv687qPC/giphy.gif" width="300" alt="programming gif" />

---

## 🌍 Encuéntrame en

- 🐦 [Twitter](https://twitter.com/ervcdev)
- 💼 [LinkedIn](https://www.linkedin.com/in/ervcdev)
- 🌐 [Portafolio](https://ervcdev.com)

---

## 🌐 Idiomas

- 🇪🇸 **Español** — Nativo
- 🇬🇧 **English** — Mejorando hacia B1/B2

---

![Visitas](https://komarev.com/ghpvc/?username=ervcdev&label=Visitas&color=blue)
`

export default function ReadmePreview() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'hsl(var(--background))' }}>
      {/* Top bar — mimics GitHub header */}
      <header
        className="sticky top-0 z-10 border-b px-6 py-3 flex items-center gap-3"
        style={{
          backgroundColor: 'hsl(220 18% 7%)',
          borderColor: 'hsl(var(--border))',
        }}
      >
        {/* GitHub-like octocat icon */}
        <svg height="24" width="24" viewBox="0 0 16 16" fill="hsl(var(--foreground))" aria-hidden="true">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
        <span className="text-sm font-medium" style={{ color: 'hsl(var(--foreground))' }}>
          ervcdev
        </span>
        <span style={{ color: 'hsl(var(--muted))' }}>/</span>
        <span className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
          ervcdev
        </span>
        <span
          className="ml-2 text-xs px-2 py-0.5 rounded-full border font-medium"
          style={{
            color: 'hsl(var(--accent))',
            borderColor: 'hsl(var(--accent) / 0.4)',
            backgroundColor: 'hsl(var(--accent) / 0.1)',
          }}
        >
          README Preview
        </span>
      </header>

      {/* Main content area */}
      <main className="max-w-4xl mx-auto px-4 py-10">
        {/* Profile card header */}
        <div
          className="flex items-start gap-4 mb-8 p-5 rounded-xl border"
          style={{
            backgroundColor: 'hsl(var(--surface))',
            borderColor: 'hsl(var(--border))',
          }}
        >
          {/* Avatar placeholder */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold shrink-0"
            style={{ backgroundColor: 'hsl(var(--accent) / 0.15)', color: 'hsl(var(--accent))' }}
          >
            EC
          </div>
          <div>
            <h1 className="text-xl font-bold" style={{ color: 'hsl(var(--foreground))' }}>
              Ervin Castro Perez
            </h1>
            <p className="text-sm mt-0.5" style={{ color: 'hsl(var(--muted))' }}>
              ervcdev
            </p>
            <p className="text-sm mt-2" style={{ color: 'hsl(var(--foreground) / 0.75)' }}>
              Web3 Developer · Solidity & TypeScript · Colombia
            </p>
          </div>
        </div>

        {/* README rendered content */}
        <div
          className="rounded-xl border p-6 md:p-10"
          style={{
            backgroundColor: 'hsl(var(--surface))',
            borderColor: 'hsl(var(--border))',
          }}
        >
          <div className="flex items-center gap-2 mb-6 pb-4 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
            {/* File icon */}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="hsl(var(--muted))">
              <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0113.25 16h-9.5A1.75 1.75 0 012 14.25V1.75zm1.75-.25a.25.25 0 00-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 00.25-.25V6h-2.75A1.75 1.75 0 019 4.25V1.5H3.75zm6.75.062V4.25c0 .138.112.25.25.25h2.688a.252.252 0 00-.011-.013L10.513 1.573a.248.248 0 00-.013-.011z" />
            </svg>
            <span className="text-sm font-mono" style={{ color: 'hsl(var(--muted))' }}>
              README.md
            </span>
          </div>

          <article className="prose-readme">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
            >
              {README_CONTENT}
            </ReactMarkdown>
          </article>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs mt-8" style={{ color: 'hsl(var(--muted))' }}>
          Vista previa generada desde <span className="font-mono">README.md</span> · ervcdev/ervcdev
        </p>
      </main>
    </div>
  )
}
