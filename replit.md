# MaintainX Digital Transformation Engine

## Overview

The MaintainX Digital Transformation Engine is an enterprise-grade consultative assessment platform designed to help industrial organizations identify gaps in their ISA-95 tech stack architecture. The application analyzes existing technology implementations across industrial automation layers (ERP, MES, SCADA, PLC) and provides AI-powered strategic recommendations for digital transformation initiatives.

Unlike traditional assessment tools, this platform positions itself as a high-end consulting experience, featuring dual assessment modes (Quick and Deep Dive), animated visualizations of architectural paradigm shifts, and exportable strategy decks with actionable insights.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript in a Vite-powered SPA
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state with aggressive caching (staleTime: Infinity)
- **UI Framework**: Shadcn UI components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens following the "New York" variant
- **Animations**: Framer Motion for the signature "Paradigm Shift" visualization and page transitions

**Design System**:
- Fixed color palette centered on "Hydraulic Blue" (#001E40) with MaintainX Blue (#246CFF) accents
- Typography exclusively uses Inter font (300-700 weights)
- Consultative, enterprise-focused aesthetic inspired by Linear, Notion, and Stripe
- Progressive disclosure pattern with dual-complexity modes

**Key Frontend Components**:
- Multi-step wizard with progress tracking
- Interactive ISA-95 pyramid visualization that transforms into unified namespace architecture
- Gap analysis cards with severity-based color coding
- AI-generated recommendation panels

### Backend Architecture

**Runtime**: Node.js with Express.js in ESM mode
- **TypeScript**: Strict mode enabled across entire stack
- **API Pattern**: RESTful endpoints with JSON payloads
- **Build System**: esbuild for production bundling

**Core Logic Engines**:
1. **Consultant Engine** (`server/consultant-engine.ts`): Gap analysis algorithm that identifies disconnects in ISA-95 layers (e.g., Level 1 PLC + Level 4 ERP with no Level 3 MES creates critical visibility gap)
2. **Recommendation System**: Prescriptive logic suggesting specific vendors (Inductive Automation Ignition, AVEVA, GE iFIX) based on identified gaps
3. **AI Integration**: OpenAI-powered executive summary generation with rate-limiting and retry logic

**Data Flow**:
1. Client submits assessment selections (categories, vendors, cultural maturity)
2. Backend validates via Zod schemas
3. Consultant engine analyzes gaps against ISA-95 hierarchy
4. OpenAI generates consultative insights
5. Results stored in database with generated recommendations
6. PPTX export on-demand

### Data Storage

**ORM**: Drizzle ORM with PostgreSQL dialect
- Schema-first approach with TypeScript types generated from Drizzle schemas
- Connection: Neon serverless PostgreSQL with WebSocket support

**Schema Design**:
- `categories`: ISA-95 classification system (ERP, MES, SCADA, PLC) with level mappings
- `vendors`: Technology providers linked to categories, tagged as legacy/modern
- `assessments`: User submissions with JSONB columns for flexible data (selectedVendors, selectedCategories, gaps array, AI recommendations)

**Seeding Strategy**: Database initialization checks for existing data before seeding to support idempotent deployments. Pre-populated with industrial technology categories and major vendors (SAP, Ignition, Procore, etc.).

### External Dependencies

**AI Services**:
- **OpenAI API**: Uses Replit AI Integrations service (OpenAI-compatible) for generating consultative insights
- **Rate Limiting**: Implemented with `p-limit` and `p-retry` for resilient API calls
- **Prompt Engineering**: Executive-level summaries focused on ROI and strategic value

**Document Generation**:
- **pptxgenjs**: PowerPoint strategy deck generation with custom branded templates
- **Export Structure**: 5-slide deck (Executive Summary, Current State, Future State, Gap Analysis, Immediate Wins)

**Third-Party UI Libraries**:
- **Radix UI**: Complete set of accessible component primitives (@radix-ui/react-*)
- **Embla Carousel**: Carousel functionality (embla-carousel-react)
- **Lucide React**: Icon system
- **React Hook Form**: Form validation with @hookform/resolvers

**Development Tools**:
- **Vite Plugins**: Runtime error overlay, cartographer (Replit-specific), dev banner
- **Session Management**: connect-pg-simple for PostgreSQL-backed sessions

### Key Architectural Decisions

**Monorepo Structure**:
- `/client`: React frontend with full TypeScript support
- `/server`: Express backend and business logic
- `/shared`: Shared schemas and types (Drizzle + Zod) for type safety across boundaries
- **Rationale**: Enables type sharing between frontend and backend while maintaining separation of concerns

**Database Choice (Neon Serverless)**:
- **Problem**: Need for scalable PostgreSQL with minimal ops overhead
- **Solution**: Neon serverless with WebSocket-based connections
- **Trade-offs**: Vendor lock-in vs operational simplicity; chose simplicity for MVP

**AI Integration Pattern**:
- **Problem**: Need for dynamic, consultative content generation
- **Solution**: OpenAI streaming with retry logic and rate limiting
- **Alternative Considered**: Template-based recommendations (rejected for lack of personalization)
- **Pros**: Highly personalized, executive-level insights
- **Cons**: Cost per assessment, potential latency, dependency on external service

**Animation Strategy**:
- **Problem**: Need to create "wow moment" that visualizes paradigm shift
- **Solution**: Framer Motion for ISA-95 pyramid → unified namespace transformation
- **Rationale**: Communicates complex architectural concept visually, reinforces consultative positioning

**Session Storage**:
- **Current**: Stateless API with database-backed assessment storage
- **Future Consideration**: May add session management if multi-step persistence needed
- **Trade-off**: Stateless simplicity vs user experience continuity