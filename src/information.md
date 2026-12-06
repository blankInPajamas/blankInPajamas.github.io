<!--
  INFORMATION FILE — the single source of content for the portfolio.

  Edit this file, then rebuild the page:
      node src/build.js

  Format (two layers):
    # Profile               identity block (left column of the site)
    ## Titles               navbar list; the order here is the navbar order
    ## <Section>            LAYER 1 — one per title, name must match the title exactly
    ### <Entry>             LAYER 2 — one item inside a section
    - Key: value            a field of the entry (or of the section, if written before any ###)
      - sub item            an indented bullet turns the field above into a list

  Notes:
    - Anything inside these comment markers is ignored by the build.
    - Empty fields are skipped, so leaving "- DOI:" blank is fine.
    - Inline formatting inside values: [text](url), **bold**, *italic*, `code`.
-->

# Profile
- Name: Ishmam Ahmed
- Handle: blankInPajamas
- Headline: Covert channels, and wardens that catch them.
- Tagline: Information hiding & network security
- Picture: img/ishmam-pfp-plushie.png
- Picture alt: Portrait of Ishmam Ahmed
- Email: ahmedishmam59@gmail.com
- ORCID: https://orcid.org/0009-0005-6133-6995
- Google Scholar: https://scholar.google.com/citations?user=HhiJjDcAAAAJ&hl=en&oi=sra
- LinkedIn: https://www.linkedin.com/in/ishmam-ahmed-95a3562b0/
- GitHub: https://github.com/blankInPajamas
- Site URL: https://blankinpajamas.github.io/

<!-- Home: sections shown side by side on the default view (desktop). -->
- Home: About me, Research

## Titles
<!-- Order here = navbar order. Every title needs a matching ## section below. -->
- About me
- Research
- Experience
- Projects
- Education
- Tech-stack
- Achievements


## About me
<!-- Fields directly under the section (no ### entries). -->
- Summary: I am **Ishmam Ahmed**, also known as blankInPajamas.
- Sub-summary: 
- Interests:
  - Steganography
  - Information hiding
  - Network security
  - Digital Forensics
  - Malware analysis
- Paragraph: I like knowing what happens on the wire. I study information hiding in network protocols and media codecs: how covert channels are built, and how to detect them.<br>My recent work found a bounded covert channel in Opus CELT-to-SILK transitions (submitted to SPIN 2027, preprint available). I'm now building adaptive network covert channels and the steganalysis wardens that catch them. Before research, I built security tooling: a self-hosted SIEM in Go and a real-time packet analyzer.


## Research
<!-- Fields: DOI, Author status, Status, Abstract, Page (link to research/<name>.html), Highlights (list) -->

### Exploiting Transition-Associated Redundant CELT Frames for Data Embedding in the Opus Audio Codec
- DOI: https://dx.doi.org/10.2139/ssrn.7694979
- Author status: First Author (with A.S.K.Pathan)
- Status: Under review, SPIN 2027 (preprint)
- Abstract: A bounded covert channel hidden in the zero-padded tail that libopus emits during CELT-to-SILK mode transitions.
- Page:
- Highlights:
  - Identified a deterministic 36-byte zero-padded tail during CELT-to-SILK mode transitions in two versions of libopus, uncovering a covert channel supporting 288–368 bits per stream
  - Engineered payload injection via write-offset truncation, preserving bit-identical PCM output with 100% payload recovery in controlled scenarios
  - Evaluated cross-domain detectability and robustness, formalising trailing-zero inspection boundaries to mitigate protocol-level side-channel leakage

### Does Structure Matter? An Empirical Study of Data Flow Graphs in Transformers for Decompiled Android Bytecode
- DOI:
- Author status: Third author (with H. M. Abdullah, N. S. Angkon, Md. Shohrab Hossain)
- Status: Manuscript, IEEE Access format
- Abstract: Tests whether data-flow-graph (DFG) attention still helps transformers detect vulnerabilities once decompilation has replaced every name with tokens like `class_336`. Across CodeBERT, GraphCodeBERT and UniXcoder, the DFG gave no consistent benefit over text-only encoding.
- Page:
- Highlights:
  - Built an APK-to-function pipeline (JADX → Androguard developer-code filter → Tree-sitter → DFG extraction → transformer scoring)
  - Released a DFG-annotated corpus of 199,960 functions from LVDAndro, Draper/VDISC, Juliet and Devign, plus a deduplication script
  - Compared six configurations over three paired seeds on 18,541 duplicate-filtered test samples; all fell within 0.63 points of each other, and text-only matched or beat DFG-aware attention
  - Showed that the DFG's fewer-false-negatives trade-off can be matched by simply moving the text-only model's threshold
  - Error analysis: functions with machine-generated names were missed about twice as often, consistent with graph edges losing meaning once names are gone
  - Deployed on 13 real apps (23,005 functions) with a recall-oriented threshold; code: [Triple-Transformer-APK-Defense](https://github.com/abdullah2142/Triple-Transformer-APK-Defense), corpus on [Kaggle](https://www.kaggle.com/datasets/hasanmahmudabdullah/dfgdataset2)

<!-- ### HMM-Guided Hybrid Network Steganography
- DOI:
- Author status:
- Status: In progress
- Abstract: An adaptive, closed-loop covert communication prototype combining Layer 3/4 storage channels with Layer 4 timing channels. A Hidden Markov Model adapts payload allocation between channels in response to inferred network-warden activity.
- Page:

### EcoDE-Bench: Quantifying the Efficiency and Sustainability of Server-Based Minimal Desktops
- DOI:
- Author status:
- Status: In progress
- Abstract: Evaluates the viability, performance overhead and carbon-footprint reduction of ultra-minimal Wayland desktops built directly on bare-bones server distributions.
- Page: -->



## Experience
<!-- Fields: Date, Role, Location, Work (one line), Highlights (list) -->

### United International University
- Date: Present
- Role: Research Assistant
- Location: Dhaka, BD
- Work: Research project on the security of agentic coding agents across the AI-DLC, under Mr. Azizur Rahman Anik.
- Highlights:
  - Building and testing a security-tool pipeline (Gitleaks, Trivy, Semgrep, SonarQube, NMAP) for web-based applications
  - Ran the pipeline on open-source projects, generated security reports and mapped them to OWASP Top 10 Web Vulnerabilities

### Dataedge Limited
- Date: Present
- Role: Business Application Intern
- Location: Dhaka, BD
- Work: Real-time data visualisation for a bank using Grafana and MSSQL.

### FastFlowUp
- Date: Dec 2025 – Jan 2026
- Role: SDLC Workshop Trainee (DevOps)
- Location: Dhaka, BD
- Work: Two-week training program with the real-life project "Doyat", a Grammarly-inspired Bangla writing assistant.
- Highlights:
  - Designed a CI pipeline for automated linting using GitHub Actions
  - Implemented a label-triggered staging deployment pipeline
  - Applied PR best practices, branching strategies and workflow automation in the team SDLC

### United International University
- Date: Feb 2024 – Fall 2025
- Role: Undergraduate Assistant & Grader
- Location: Dhaka, BD
- Work: Academic support for "Introduction to Computer Systems" and "OOP"; grading for "Digital Logic Design".
- Highlights:
  - Addressed student queries and counselled students on coursework challenges
  - Graded assignments with tutors, ensuring fair and accurate evaluation

### DeskGamers
- Date: Jul 2022 – Sep 2022
- Role: Content Writer
- Location: Delhi, IND
- Work: Beta-tested video games, reported bugs and gameplay issues, and wrote articles for the company website.


## Projects
<!--
  Type: Project      → fields: Repo, Summary, Category, Tech, Media, Highlights
  Type: Open-source  → fields: Repo, PR, Summary, Status, Tech, Highlights
  Category becomes a filter button on the site.
-->

### SentinelGo
- Type: Project
- Repo: https://github.com/blankInPajamas/SentinelGo
- Category: Security
- Summary: Self-hosted SIEM. A modular Go pipeline (collector → parser → storage → detector → alerting) that normalises multi-format logs into one event schema.
- Tech: Go, Syslog/SSH log parsing, Event correlation, REST API
- Media:
- Highlights:
  - SSH/syslog auth parser verified end-to-end on 24 sample events
  - Brute-force detection rule engine with real-time alerts
  - REST API and web dashboard in progress

### PacketSniff
- Type: Project
- Repo: https://github.com/blankInPajamas/PacketSniff
- Category: Security
- Summary: Network packet analyser with a live dashboard. A Scapy capture daemon streams parsed frames over Redis and WebSockets to every open browser.
- Tech: Django, Django Channels, Scapy, Redis, WebSockets, Daphne, Chart.js, Tailwind CSS
- Media:
- Highlights:
  - Async ASGI pipeline multiplexing live packet streams to multiple sessions
  - Interactive hex-view packet inspector
  - Kernel-level BPF filters controllable in real time from the frontend

### Homelab
- Type: Project
- Repo: https://github.com/blankInPajamas/homelab
- Category: Infrastructure
- Summary: Self-hosted, Docker Compose infrastructure behind Nginx with subdomain routing, TLS termination and a default-deny firewall.
- Tech: Docker, Nginx, ufw/iptables, Prometheus, Grafana, Ubuntu Server
- Media:
- Highlights:
  - Segmented public services from internal-only backends with ufw/iptables
  - Fixed container ports bypassing the firewall via the DOCKER-USER chain
  - Prometheus/Grafana monitoring across all services

### &OS
- Type: Project
- Repo:
- Category: Infrastructure
- Summary: Lightweight Linux distribution on Ubuntu Server 24.04 for older hardware — idles at ~660 MB RAM with near-zero CPU.
- Tech: Linux, Ubuntu Server, Sway, Wayland, Waybar, Alacritty, Bash
- Media:

### The Journey
- Type: Project
- Repo:
- Category: Games
- Summary: Choice-driven story game where Gemini-powered NPCs react to the player's decisions, tracked feelings and words.
- Tech: Godot, GDScript, Gemini API, Python, Bash
- Media:

### Microvest
- Type: Project
- Repo:
- Category: Web
- Summary: Crowdfunding platform connecting investors with local businesses — funding requests, equity shares and profit-sharing models.
- Tech: Django, React, MongoDB
- Media:

### Matrisheba
- Type: Project
- Repo:
- Category: Web
- Summary: Community healthcare platform supporting rural women with pregnancy resources, with roles for doctors, volunteers and users.
- Tech: PHP, HTML, CSS, JavaScript
- Media:

<!--
### Moonspray
- Type: Project
- Repo:
- Category: Web
- Summary: Perfume and decant e-commerce platform.
- Tech: Next.js, React, Node.js, Express, TypeScript, PostgreSQL, Prisma, Supabase, Zustand, TanStack Query, Tailwind CSS
-->

### excelize
- Type: Open-source
- Repo: https://github.com/qax-os/excelize
- PR: 2217
- Status: Reviewed
- Summary: Fixed an image-distortion bug in a ~21k-star Go spreadsheet library — the OOXML `editAs` anchor attribute was lost across two code paths.
- Tech: Go, OOXML, XML parsing, Unit testing
- Highlights:
  - Root-caused the anchor-parsing issue in two independent code paths
  - Added a regression test using a real WPS Office .xlsx file
  - Verified against the full test suite, go vet and gofmt


## Education
<!-- Fields: Date, Degree, Results -->

### United International University
- Date: Oct 2022 – Oct 2026
- Degree: BSc in Computer Science & Engineering
- Results: CGPA 3.85

### Dhanmondi Tutorial — A Levels
- Date: Oct 2019 – Oct 2021
- Degree: A Levels
- Results: 3A, 1B

### Dhanmondi Tutorial — O Levels
- Date: Oct 2017 – Oct 2019
- Degree: O Levels
- Results: 7A*, 1A


## Tech-stack
<!-- Each ### is a group; Items is a comma-separated list. -->

### Languages
- Items: Go, Python, JavaScript, TypeScript, C++, Java, SQL, PHP, GDScript, Bash, HTML, CSS

### Databases
- Items: PostgreSQL, MongoDB, Redis, SQLite

### DevOps & Infrastructure
- Items: Docker, Nginx, ufw/iptables, Git, GitHub Actions, AWS, Linux, Ubuntu Server, Prometheus, Grafana

### Networking & Security
- Items: Scapy, WebSockets/ASGI, Daphne, OOXML/XML parsing, Log parsing & threat detection

### Backend & Frameworks
- Items: Django, Django Channels, DRF, Node.js, Express.js, React

### Systems & Desktop
- Items: Sway, Wayland, Waybar, Alacritty


## Achievements
<!-- Fields: Award, Year, Summary -->

### Blockchain & AI Olympiad Bangladesh — Blockchain category
- Award: Finalist
- Year: 2026

### Blockchain & AI Olympiad Bangladesh — AI category
- Award: Finalist
- Year: 2026

### Harvard Health Systems Innovation Lab (HSIL) Hackathon
- Award: Finalist
- Year: 2026

### BUP IV
- Award: Novice Finalist
- Year: 2025

### Hult Prize Competition UIU
- Award: 1st Runner-up
- Year: 2024

### Khulna Nationals
- Award: Pre-finalist
- Year: 2024

### KUET IV
- Award: Top Breaking Adjudicator
- Year: 2023

### Hult Prize Competition UIU
- Award: Finalist
- Year: 2023

### Presentation Champ: Season 1
- Award: Finalist
- Year:
