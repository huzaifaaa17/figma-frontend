# Brewline: Figma to Website (PUCIT HCI Lab 07)

A responsive landing page generated from a Figma design using the **Figma MCP Server**, then refactored by hand for semantics, responsiveness and accessibility.

- **Figma file:** https://www.figma.com/design/vtGXwrF7kJPXfU80P5oYTH
- **Live site:** https://huzaifaaa17.github.io/figma-frontend/

## Pipeline
1. **Prepare Figma file**: Auto Layout on every container (Fill / Hug resizing), semantic layer names (`Navbar`, `HeroSection`, `FeatureCard`, `PrimaryButton`...), Variables for colors, spacing and radius, SVG icons as vector nodes.
2. **Connect Figma MCP**: remote server `https://mcp.figma.com/mcp` (see `.vscode/mcp.json` and `.cursor/mcp.json`).
3. **Generate code**: the agent called `get_design_context` on the `Homepage - Desktop 1440` frame; the Figma variables were mapped to CSS custom properties (`src/input.css`) and Tailwind theme tokens (`tailwind.config.js`).
4. **Refactor**: no `position: absolute` layout, HTML5 landmarks, mobile-first breakpoints, hover/focus states, labelled form controls, alt text.

## Figma → CSS mapping
| Figma | Code |
|---|---|
| Auto Layout | `flex` / `grid` + `gap` + padding utilities |
| Fill container / Hug contents | `flex-1`, `w-full` / intrinsic sizing |
| Auto Layout wrap (FeatureGrid) | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` |
| Variables (`color/brand-primary`...) | `--color-brand-primary`... → Tailwind `brand-primary` |
| `PrimaryButton`, `FeatureCard`, `FormField` components | `.btn-primary`, `.feature-card`, `.field-input` |

## Run locally
```bash
npm install
npm run build   # compiles Tailwind to css/styles.css
# open index.html or use any static server
```
`css/styles.css` is committed so GitHub Pages / Netlify / Vercel can serve the site with no build step.

## Responsive checks
Desktop 1440px (hero side-by-side, 3-column grid), Tablet 768px (stacked hero, 2-column grid), Mobile 375px (single column, hamburger menu). No horizontal scroll at any width.

## Accessibility
Skip link, landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, `<label for>` on all inputs, visible `:focus-visible` outlines, hover states, `aria-expanded` menu, `aria-live` form status, descriptive `alt` on the hero image (decorative icons use `alt=""`), AA colour contrast.
"# figma-frontend" 
