<div align="center">

# Ekta Harde

Turning real-world problems into working code.

<a href="https://www.linkedin.com/in/ektah/"><img src="https://icons-samuel.netlify.app/linkedin.png" width="40" height="40" alt="LinkedIn" title="LinkedIn"></a>
&nbsp;
<a href="https://github.com/Ekta-9"><img src="https://icons-samuel.netlify.app/github.png" width="40" height="40" alt="GitHub" title="GitHub"></a>
&nbsp;
<a href="https://leetcode.com/u/Ekta_9/"><img src="https://raw.githubusercontent.com/Ekta-9/Ekta-9/main/icons/leetcode.png" width="40" height="40" alt="LeetCode" title="LeetCode"></a>
&nbsp;
<a href="https://codeforces.com/profile/ektaharde"><img src="https://raw.githubusercontent.com/Ekta-9/Ekta-9/main/icons/codeforces.png" width="40" height="40" alt="Codeforces" title="Codeforces"></a>
&nbsp;
<a href="mailto:ektaharde@gmail.com"><img src="https://raw.githubusercontent.com/Ekta-9/Ekta-9/main/icons/gmail.png" width="40" height="40" alt="Email" title="Email"></a>

</div>

<div align="center">

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbW1wNnc5M3VyMmc1bXZuYjAxZmlpYXExcGFjdWFkdjJpeXIxeHczcyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/cC4jUAUPDQ91K/giphy.gif" width="400">

</div>

---

I build systems where AI/ML meets backend engineering. Training models, building RAG pipelines and autonomous agents, wiring them into secure APIs, and shipping things that actually hold up in production. Always looking to contribute to something impactful.

---

## Stack

<div align="center">

<img src="https://icons-samuel.netlify.app/python.png" width="48" height="48" alt="Python" title="Python">
<img src="https://raw.githubusercontent.com/Ekta-9/Ekta-9/main/icons/pytorch.png" width="48" height="48" alt="PyTorch" title="PyTorch">
<img src="https://raw.githubusercontent.com/Ekta-9/Ekta-9/main/icons/tensorflow.png" width="48" height="48" alt="TensorFlow" title="TensorFlow">
<img src="https://raw.githubusercontent.com/Ekta-9/Ekta-9/main/icons/scikitlearn.png" width="48" height="48" alt="scikit-learn" title="scikit-learn">
<img src="https://raw.githubusercontent.com/Ekta-9/Ekta-9/main/icons/opencv.png" width="48" height="48" alt="OpenCV" title="OpenCV">
<img src="https://icons-samuel.netlify.app/fastapi.png" width="48" height="48" alt="FastAPI" title="FastAPI">
<img src="https://icons-samuel.netlify.app/postgresql.png" width="48" height="48" alt="PostgreSQL" title="PostgreSQL">
<img src="https://icons-samuel.netlify.app/supabase.webp" width="48" height="48" alt="Supabase" title="Supabase">
<img src="https://icons-samuel.netlify.app/redis.png" width="48" height="48" alt="Redis" title="Redis">
<img src="https://icons-samuel.netlify.app/docker.png" width="48" height="48" alt="Docker" title="Docker">
<img src="https://icons-samuel.netlify.app/git.png" width="48" height="48" alt="Git" title="Git">
<img src="https://icons-samuel.netlify.app/aws.png" width="48" height="48" alt="AWS" title="AWS">
<img src="https://icons-samuel.netlify.app/postman.png" width="48" height="48" alt="Postman" title="Postman">

</div>

---

## Projects

### HeartTrace — Congenital Heart Defect Screening
`Java` `Spring Boot` `FastAPI` `PostgreSQL` `PyTorch` `Docker`

A full-stack screening platform for detecting congenital heart defects (Normal / ASD / VSD) from chest X-rays,
built with production-grade security since it handles patient data.

- Custom dual-branch **ConvNeXt-Base** classifier — **82.6% accuracy · 0.83 macro F1**
- FastAPI inference service integrated with a Spring Boot backend exposing **24 REST APIs** over PostgreSQL (Supabase)
- JWT auth, per-record RBAC (owner/editor/viewer), and envelope encryption — AES-GCM for patient data + RSA-OAEP key wrapping with session-scoped key caching
- S3-compatible storage (Supabase Storage in prod, MinIO in dev); deployed via Docker, Render, Vercel, and Hugging Face Spaces

[![Repo](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Ekta-9/CHD-Project) [![Demo](https://img.shields.io/badge/Live%20Demo-000000?style=flat-square&logo=vercel&logoColor=white)](https://chd-for-epics.vercel.app/main.html)

---

### Legal Document Simplifier
`Python` `FastAPI` `Groq LLM` `sentence-transformers` `PyMuPDF` `Docker`

An async pipeline that turns dense legal contracts into plain-language summaries, tuned to minimize LLM cost and re-processing.

- Async FastAPI pipeline parsing PDF/DOCX/text contracts into clauses via a job-based background workflow with a polling frontend
- Cut LLM calls per document **5×** by batching Groq requests with concurrency control and rate-limit backoff
- SQLite clause cache eliminating repeat calls entirely on identical re-uploads
- Self-check-and-retry verification, glossary retrieval via sentence-transformers, readability scoring, and an 85-test mocked suite

[![Repo](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Ekta-9/legal-simplifier)

---

## GitHub Stats

<div align="center">

[![GitHub Streak](https://streak-stats.demolab.com?user=Ekta-9&theme=tokyonight&hide_border=true)](https://git.io/streak-stats)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Ekta-9/Ekta-9/output/pacman-contribution-graph-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Ekta-9/Ekta-9/output/pacman-contribution-graph.svg">
  <img alt="Pac-Man contribution graph" src="https://raw.githubusercontent.com/Ekta-9/Ekta-9/output/pacman-contribution-graph.svg">
</picture>

</div>
