# Design & Implementation Spec: Aditya Pillai Portfolio Clone

## Reference Ground Truth
- **Source Website**: https://www.adityapillai.dev
- **Goal**: Faithful clone of Aditya Pillai's portfolio, matching its dark/light theme, mint/green accent color scheme (`#b8f2e6` dark, `#aed9e0` light, `#1c1c1c` dark background), smooth Framer Motion animations, interactive project modals with detailed challenges & solutions, experience timeline, skills grid, about section, and contact form.

## Core Design Characteristics
- **Theme**: Dark mode by default (with toggle for light mode).
- **Color Palette**:
  - Dark mode: Background `#1c1c1c`, Accent mint `#b8f2e6`, Secondary slate/gray tones.
  - Light mode: Background `#fafafa`, Accent soft blue `#aed9e0`, Text dark slate `#5e6472`.
- **Typography**: Clean sans-serif font family with precise weight hierarchies (bold headings, light/medium body text).
- **Animations**: Framer Motion staggered entrances, spring physics, smooth floating badges, interactive hover lift effects on project cards and skill categories.
- **Sections**:
  1. Navbar with smooth scrolling & theme toggle.
  2. Hero with role typing/animation, CTA buttons, profile image frame, social links.
  3. Experience Timeline (SWE Intern at Labdox).
  4. Projects Section (ScaffoldAI, Breathe Map, The LogBook, Eco-Classify) with interactive modal view showing full description, features, challenges, solutions, tech stack tags, GitHub and live links.
  5. About Me Section.
  6. Skills Grid (Frontend, Backend, Programming Languages, Databases, Tools, Libraries).
  7. Contact / Footer section.
