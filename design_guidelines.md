# MaintainX Digital Transformation Engine - Design Guidelines

## Design Approach
**Reference-Based:** Enterprise SaaS platforms like Linear, Notion, and Stripe - emphasizing consultative professionalism, data visualization clarity, and guided workflows. This is a high-stakes B2B tool requiring credibility and sophistication.

## Core Design Principles
1. **Consultative Authority:** Every interaction should feel like working with a senior solutions architect
2. **Visual Storytelling:** Complex technical concepts visualized through animated transitions and diagrams
3. **Progressive Disclosure:** Dual-mode complexity (Quick vs Deep Dive) with clear paths
4. **Data Confidence:** Charts, diagrams, and metrics presented with precision and clarity

## Typography System
**Primary Font:** Inter (Google Fonts) - complete weight range (300-700)

**Hierarchy:**
- Hero Headlines: 48-64px, weight 700, tight leading
- Section Headers: 32-40px, weight 600
- Subsections: 24px, weight 600
- Body Large: 18px, weight 400, line-height 1.6
- Body Standard: 16px, weight 400, line-height 1.7
- UI Labels: 14px, weight 500, letter-spacing tight
- Captions/Metadata: 12px, weight 400, text opacity 70%

## Color System (Fixed Specification)
**Backgrounds:**
- Primary: Hydraulic Blue (#001E40)
- Secondary panels: #002952 (lighter variant)
- Cards/Surfaces: #003366 with subtle borders

**Accents:**
- MaintainX Blue: #246CFF (CTAs, active states, links)
- Success/Positive: Safety Green (#2ED888)
- Warning/Gaps: Safety Orange (#FFA945)
- Error/Critical: #FF4545

**Text:**
- Primary: #FFFFFF
- Secondary: #B8C5D6
- Muted: #7A8FA8

## Layout System
**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 24 (consistent rhythm)
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24
- Card gaps: gap-6
- Container max-width: max-w-7xl

**Grid Structure:**
- Wizard steps: Single column, max-w-3xl centered
- Results dashboard: 2-column split (diagram left, analysis right)
- Assessment cards: 2-3 column grid on desktop, stack on mobile

## Component Library

### Navigation
Top navigation bar with dark background (#001E40):
- Logo left, progress indicator center, action buttons right
- Height: h-16
- Fixed positioning during wizard flow

### Assessment Wizard
**Mode Toggle (Critical First Interaction):**
- Large card-based selection: "Quick Assessment (5 min)" vs "Deep Dive (15 min)"
- Each mode card: min-h-48, hover lift effect, clear iconography
- Selection state: MaintainX Blue border + glow

**Question Cards:**
- White text on dark panels (#003366)
- Radio/checkbox groups with generous spacing (gap-4)
- Multi-select vendor lists: Checkbox grid, 2-3 columns
- Progress bar: MaintainX Blue fill, always visible

**Category Sections:**
- Clear headers with ISA-95 level indicators (Level 1-4, Construction)
- Expandable sections for Deep Dive mode
- Vendor logos displayed as small badges when selected

### The "Paradigm Shift" Visualization
**Hero Animation Section:**
- Full-width container, min-h-screen, dark background
- Side-by-side layout: "Current State" (left) → "Future State" (right)
- ISA-95 Pyramid visualization using stacked rectangular blocks
- Gap layers highlighted in Safety Orange (#FFA945)
- MaintainX integration layer: Pulsing MaintainX Blue bar with subtle glow
- Framer Motion orchestration: Stagger animation over 2.5 seconds
- React Flow for connection lines and data flow indicators

### Gap Analysis Dashboard
**Layout:**
- Sticky sidebar (left, w-80): Gap summary cards, severity indicators
- Main content area: Detailed gap explanations with vendor recommendations
- Each gap card: Icon, severity badge (green/orange), title, description

**Recommendation Cards:**
- "Best-in-Class" section: Highlighted with MaintainX Blue accent border
- "Legacy Alternatives" section: Standard cards
- Each vendor card: Logo placeholder, integration notes, effort estimate

### AI-Generated Report Section
**Report Preview:**
- 5-slide carousel preview showing deck structure
- Slide thumbnails in grid (1-2-2 layout)
- "Download Strategy Deck" CTA: Prominent, MaintainX Blue, icon included

### Forms & Inputs
**Shadcn UI Components (Dark Theme):**
- Input fields: Dark backgrounds (#003366), white text, MaintainX Blue focus rings
- Buttons Primary: MaintainX Blue background, white text, subtle hover lift
- Buttons Secondary: Transparent with MaintainX Blue border
- Radio/Checkbox: MaintainX Blue when selected
- Select dropdowns: Dark themed with smooth animations

## Interactive Elements

### Buttons
- Primary CTA: bg-[#246CFF], rounded-lg, px-6 py-3, font-semibold, hover scale-105
- Secondary: border-[#246CFF], text-[#246CFF], hover bg-[#246CFF]/10
- Ghost: text-[#246CFF], hover bg-[#246CFF]/5
- Destructive: bg-[#FF4545] for rare critical actions

### Cards
- Background: #003366 with 1px border (#246CFF at 20% opacity)
- Rounded: rounded-xl
- Hover state: Subtle lift (translateY -2px), border opacity increase
- Shadow: Minimal, focus on border definition

### Diagrams (React Flow)
- Node styling: Rounded rectangles, vendor colors when available
- Connectors: Animated dashed lines showing data flow
- MaintainX nodes: Distinctive with brand blue
- Gap indicators: Orange dashed outlines

## Animation Strategy (Framer Motion)
**Use Cases Only:**
1. Paradigm Shift transformation: The centerpiece animation
2. Progress transitions: Smooth step-to-step wizard flow
3. Card reveals: Stagger animation for gap analysis results
4. Micro-interactions: Button hover, card hover (scale + lift)

**Constraints:**
- Keep animations under 300ms except the Paradigm Shift (2.5s)
- Respect `prefers-reduced-motion`
- No scroll-triggered animations (data-heavy app)

## Accessibility
- WCAG AA contrast ratios maintained (white on #001E40 = 15.4:1)
- Keyboard navigation for entire wizard flow
- ARIA labels for all interactive diagrams
- Focus indicators using MaintainX Blue rings (ring-2 ring-[#246CFF])

## Images
No hero images needed - this is a data/visualization-driven application. The "Paradigm Shift" animated diagram serves as the visual centerpiece. Use placeholder icons for vendor logos (Font Awesome or Heroicons for generic tech icons).

## Professional Polish
- Generous whitespace creates breathing room (min-h-24 between sections)
- "Clay mockup" aesthetic: Subtle gradients on dark panels, soft shadows
- Consistent border radius (rounded-lg for small, rounded-xl for large)
- No harsh edges - everything feels sculpted and premium