# Frontend Development Plan — EO/AI Geospatial Intelligence Platform

## Team

| Member | Role | Primary Ownership |
|---|---|---|
| **Diksha** | Core Frontend Developer | Frontend architecture, main UI, API integration, state management, overall integration |
| **Srishti Maurya** | Frontend + 3D/Graphics Developer | 3D geospatial visualization, interactive maps, animations, charts and visual experience |

---

# 1. Frontend Goal

Build an interactive Earth Observation intelligence platform where users can:

- Select a geographical region/ROI.
- Explore it on an interactive 2D/3D globe.
- View satellite/EO layers.
- Select dates and compare them.
- Inspect analysis results.
- Ask questions to the AI.
- View RAG/LLM explanations.
- Visualize numerical changes through charts.
- Interact with 3D terrain and geospatial layers.

The frontend should feel like a **professional geospatial intelligence dashboard**, not a normal CRUD website.

---

# 2. Recommended Tech Stack

## Core

```text
React
TypeScript
Vite
Tailwind CSS
shadcn/ui
```

## Geospatial / 3D

```text
CesiumJS                 ← Primary 3D Earth/EO engine
```

CesiumJS is designed for browser-based 3D globes and geospatial visualization, with WebGL acceleration and support for terrain, imagery, entities, camera controls and 3D Tiles. citeturn0search7turn0search12

Cesium can stream terrain and visualize high-resolution terrain. citeturn0search0

Cesium 3D Tiles is suitable for streaming large heterogeneous 3D geospatial datasets. citeturn0search6

## Charts

```text
Apache ECharts
```

Use it for time-series, comparison charts, heatmaps and advanced interactive data visualization.

## Animation

```text
GSAP
```

GSAP provides tweens/timelines and is framework-agnostic, making it suitable for React animations. citeturn0search1turn0search3

## State/API

```text
Zustand
TanStack Query
Axios
```

## Icons

```text
Lucide React
```

## Optional Custom 3D

```text
Three.js
React Three Fiber
```

React Three Fiber is a React renderer for three.js. citeturn0search16

**Recommendation:** Use CesiumJS for the actual Earth/geospatial scene. Use Three.js/R3F only for additional custom 3D graphics if needed.

---

# 3. Diksha — Core Frontend Developer

Diksha owns the **main frontend architecture and integration**.

## Responsibilities

### Project setup

- [ ] Create React + TypeScript + Vite project.
- [ ] Configure Tailwind CSS.
- [ ] Configure routing.
- [ ] Configure Zustand.
- [ ] Configure TanStack Query.
- [ ] Create common UI components.
- [ ] Establish folder structure and coding conventions.

### Main UI

Build:

```text
Navbar
Sidebar
Dashboard
Dataset selector
Location selector
Date selector
Layer controls
Analysis panel
AI assistant
Loading/error states
```

### Application pages

```text
Home
Explorer
Analysis
AI Assistant
About
```

### Region/data controls

Create UI for:

```text
Location search
Latitude / longitude
Bounding box
ROI selection controls
Dataset selection
Date A
Date B
Analyze
Reset
```

### Backend integration

Connect to Ashwani's FastAPI:

```text
POST /analyze
POST /compare
POST /ask
GET  /health
```

Handle:

```text
Loading
Success
Errors
Empty responses
Invalid input
Retry
```

### Analysis dashboard

Display:

```text
Metric
Date A
Date B
Absolute change
Percentage change
Evidence
Data source
```

Example:

```text
┌──────────────────────────────┐
│ TEMPORAL ANALYSIS            │
├──────────────────────────────┤
│ Date A       36.4             │
│ Date B       39.1             │
│ Change       +2.7             │
│ Change %     +7.4%            │
└──────────────────────────────┘
```

### AI assistant

Build:

```text
┌─────────────────────────────────┐
│ EO AI ASSISTANT                 │
├─────────────────────────────────┤
│ User: What changed here?        │
│                                 │
│ AI: Based on EO evidence...     │
│                                 │
├─────────────────────────────────┤
│ Ask a question...        [➤]    │
└─────────────────────────────────┘
```

Connect it to:

```text
POST /ask
```

---

# 4. Srishti Maurya — 3D + Graphics + Interactive Frontend

Srishti owns the **visual/geospatial experience**.

## Primary responsibilities

```text
3D Globe
3D Terrain
Satellite layers
EO overlays
ROI visualization
Camera animation
Temporal animation
Heatmaps
Charts
Visual effects
Interactive map controls
```

---

# 5. Srishti — CesiumJS 3D Globe

Create:

```text
3D Earth
```

Support:

```text
Rotate
Zoom
Pan
Tilt
Reset camera
Fly to location
```

CesiumJS supports imagery, terrain, 3D Tiles and camera controls for this type of application. citeturn0search12

---

# 6. Srishti — Satellite/EO Layers

Display:

```text
Base globe
    ↓
Satellite imagery
    ↓
EO analysis layer
```

Layer controls:

```text
☑ Satellite imagery
☑ EO analysis
☑ Terrain
☐ Boundaries
```

Add:

```text
Show/hide
Opacity
Layer ordering
```

Do not send huge raw satellite files directly to the browser. The backend/data pipeline should provide browser-appropriate imagery/tiles.

---

# 7. Srishti — ROI Interaction

When a user selects a region:

```text
Search location
      ↓
Camera fly-to
      ↓
Draw/select ROI
      ↓
Highlight ROI
      ↓
Display metadata
```

Use:

```text
Polygon
Rectangle
Polyline
Point markers
```

The selected ROI should be visually obvious.

---

# 8. Srishti — 3D Terrain

Enable:

```text
3D terrain
```

Allow:

```text
Rotate
Tilt
Zoom
Inspect
```

Cesium supports terrain streaming and terrain lighting/water effects. citeturn0search0

---

# 9. Srishti — 3D Data Visualization

Where scientifically appropriate, visualize:

```text
3D terrain
+
Satellite imagery
+
EO overlays
+
3D Tiles
```

Use 3D Tiles when the project has suitable 3D geospatial content. Cesium's 3D Tiles system is designed for large streamed geospatial datasets. citeturn0search6

**Do not artificially turn every raster into 3D.** Use 3D when it improves understanding.

---

# 10. Srishti — Temporal Animation

Create an interactive timeline:

```text
DATE A ───────────── DATE B
        ●────────●
```

Controls:

```text
Play
Pause
Previous
Next
Speed
```

For multiple dates:

```text
2025-06-15
     ↓
2025-06-20
     ↓
2025-06-25
     ↓
2025-07-01
     ↓
2025-07-15
```

As the timeline moves, the EO layer should update.

---

# 11. Srishti — Change Visualization

Use data-driven transitions:

```text
Before
   ↓
Transition
   ↓
After
```

Possible techniques:

```text
Opacity transition
Difference layer
Heatmap
Contour
Animated boundary
Data pulse
```

Animation should communicate the change, not merely decorate the UI.

---

# 12. Srishti — Camera Animation

Example:

```text
Global Earth
     ↓
India
     ↓
Selected city/region
     ↓
ROI
     ↓
Analysis view
```

Keep camera transitions short and useful.

GSAP can also be used for surrounding UI transitions and timelines. citeturn0search1

---

# 13. Srishti — Charts and Graphics

Build:

```text
Line chart
Bar chart
Heatmap
Comparison chart
Timeline
```

Charts should respond to:

```text
Selected region
Selected dates
Selected metric
```

Example:

```text
Metric
│
│       ●
│     ●
│   ●
│ ●
└──────────────── Date
```

---

# 14. Visual Effects

Optional:

```text
Atmospheric glow
Animated scan line
Subtle grid
Particle effects
Data pulse
Satellite/orbit visual
Star background
```

Use them carefully.

The application should look like **scientific technology**, not a game.

---

# 15. Frontend Architecture

```text
frontend/
│
├── src/
│   ├── components/
│   │   ├── ui/                 # Diksha
│   │   ├── layout/             # Diksha
│   │   ├── map/                # Srishti
│   │   ├── charts/             # Srishti
│   │   └── ai/                 # Diksha
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Explorer/
│   │   ├── Analysis/
│   │   └── AI/
│   │
│   ├── features/
│   │   ├── geospatial/         # Srishti
│   │   ├── analysis/           # Diksha
│   │   ├── comparison/         # Diksha
│   │   └── ai/                 # Diksha
│   │
│   ├── services/               # Diksha
│   ├── store/                  # Diksha
│   ├── hooks/                  # Shared
│   ├── types/                  # Shared
│   └── utils/                  # Shared
│
└── package.json
```

---

# 16. Main Application Layout

Target:

```text
┌───────────────────────────────────────────────┐
│                    HEADER                     │
├────────────┬───────────────────────┬──────────┤
│            │                       │          │
│ CONTROLS   │       3D GLOBE       │  INFO    │
│            │                       │  PANEL   │
│ Dataset    │                       │          │
│ Location   │                       │          │
│ Dates      │                       │          │
│ Layers     │                       │          │
├────────────┴───────────────────────┴──────────┤
│        TIMELINE / ANALYSIS / AI               │
└───────────────────────────────────────────────┘
```

Diksha owns the layout.

Srishti owns the map/globe and visual modules.

---

# 17. Frontend ↔ Backend Contract

The frontend should consume structured JSON.

Example analysis response:

```json
{
  "region": {
    "name": "Delhi NCR",
    "bbox": []
  },
  "dates": {
    "dateA": "2025-06-15",
    "dateB": "2025-07-15"
  },
  "metrics": {
    "metricName": "example",
    "valueA": 0.62,
    "valueB": 0.51,
    "change": -0.11,
    "percentageChange": -17.74
  },
  "layers": [],
  "evidence": [],
  "source": "..."
}
```

AI response:

```json
{
  "answer": "...",
  "evidence": [],
  "sources": [],
  "limitations": []
}
```

---

# 18. End-to-End Frontend Flow

```text
User opens app
      ↓
Interactive Earth
      ↓
Search/select location
      ↓
Camera flies to location
      ↓
Select ROI
      ↓
Select Date A + Date B
      ↓
Select dataset/layer
      ↓
Analyze
      ↓
FastAPI
      ↓
EO + ML analysis
      ↓
Frontend receives result
      ↓
Map layer updates
      ↓
Charts update
      ↓
User asks AI
      ↓
RAG + LLM
      ↓
AI answer + evidence
```

---

# 19. Exact Work Split

## Diksha

### Core

- [ ] React/TypeScript/Vite setup
- [ ] Tailwind + shadcn/ui
- [ ] Routing
- [ ] Application layout
- [ ] Navbar
- [ ] Sidebar
- [ ] Dataset selector
- [ ] Location search UI
- [ ] Date selector
- [ ] API service
- [ ] TanStack Query
- [ ] Zustand
- [ ] Analysis dashboard
- [ ] AI chat
- [ ] Error/loading states
- [ ] Backend integration
- [ ] Final frontend integration

### Deliverable

**A complete working application shell connected to the backend.**

---

## Srishti Maurya

### 3D / Visual

- [ ] CesiumJS setup
- [ ] 3D Earth
- [ ] Terrain
- [ ] Satellite imagery
- [ ] EO overlays
- [ ] ROI rendering
- [ ] Camera controls
- [ ] Fly-to animation
- [ ] Layer controls
- [ ] Temporal timeline
- [ ] Change visualization
- [ ] Heatmap
- [ ] Charts
- [ ] GSAP animations
- [ ] Optional custom Three.js/R3F graphics
- [ ] 3D performance optimization

### Deliverable

**A polished, interactive 3D geospatial visualization system.**

---

# 20. First 3-Day Sprint

## Day 1

### Diksha

- [ ] Initialize React + TypeScript + Vite.
- [ ] Configure Tailwind.
- [ ] Create routing.
- [ ] Create Navbar.
- [ ] Create Sidebar.
- [ ] Create basic Explorer page.

### Srishti

- [ ] Install CesiumJS.
- [ ] Render 3D Earth.
- [ ] Test zoom/pan/rotation.
- [ ] Test camera fly-to.
- [ ] Test base imagery.

---

## Day 2

### Diksha

- [ ] Dataset selector.
- [ ] Date selector.
- [ ] Location search.
- [ ] API service.
- [ ] Connect `/analyze`.

### Srishti

- [ ] ROI rectangle/polygon.
- [ ] ROI highlighting.
- [ ] Terrain.
- [ ] Layer controls.
- [ ] Initial EO layer test.

---

## Day 3

### Diksha

- [ ] Analysis cards.
- [ ] AI chat panel.
- [ ] Connect `/ask`.
- [ ] Loading/error states.

### Srishti

- [ ] Temporal timeline.
- [ ] Camera animation.
- [ ] Change visualization.
- [ ] Initial ECharts graphs.

### Joint Test

```text
Select region
     ↓
Select dates
     ↓
Analyze
     ↓
Backend
     ↓
Real EO data
     ↓
Map + charts
     ↓
Ask AI
     ↓
AI answer
```

---

# 21. Development Order

Do not start with fancy effects.

Follow:

```text
1. React project
      ↓
2. Basic UI
      ↓
3. Basic Cesium globe
      ↓
4. ROI selection
      ↓
5. Backend API integration
      ↓
6. Real EO layer
      ↓
7. Analysis dashboard
      ↓
8. AI chat
      ↓
9. Temporal comparison
      ↓
10. 3D terrain
      ↓
11. Animated timeline
      ↓
12. Advanced graphics
      ↓
13. Performance optimization
      ↓
14. Final polish
```

---

# 22. Performance Rules

3D geospatial applications can become heavy.

- [ ] Do not load huge raw satellite files directly into the browser.
- [ ] Prefer streamed/tiled browser-ready data.
- [ ] Load only relevant regions when possible.
- [ ] Avoid unnecessary 3D objects.
- [ ] Limit particles and effects.
- [ ] Lazy-load heavy components.
- [ ] Dispose unused 3D resources.
- [ ] Test on average laptops.
- [ ] Test low-bandwidth conditions.
- [ ] Keep initial page load reasonable.

Cesium's 3D Tiles approach is specifically designed for streaming large geospatial datasets. citeturn0search6

---

# 23. UX Principles

Prioritize:

```text
Scientific clarity
        >
Visual effects
```

Use animation to:

```text
Guide
Explain
Reveal
Transition
```

Good:

```text
Camera smoothly flies to selected ROI.
```

Bad:

```text
Long intro animation delaying access to the analysis.
```

---

# 24. Final Frontend Feature Set

## Core

- [ ] Responsive React application
- [ ] Dataset selection
- [ ] Location search
- [ ] Date selection
- [ ] ROI selection
- [ ] API integration
- [ ] Analysis dashboard
- [ ] AI assistant

## Geospatial

- [ ] 3D globe
- [ ] 3D terrain
- [ ] Satellite imagery
- [ ] EO layers
- [ ] ROI highlighting
- [ ] Camera fly-to
- [ ] Layer controls
- [ ] Temporal visualization

## Advanced

- [ ] 3D Tiles where appropriate
- [ ] Animated timeline
- [ ] Heatmaps
- [ ] Difference layers
- [ ] Scientific charts
- [ ] Interactive tooltips
- [ ] Smooth transitions
- [ ] Data-driven visual effects

---

# 25. Definition of Done

The frontend is complete when a user can:

```text
Open application
      ↓
See interactive Earth
      ↓
Search/select a location
      ↓
Select ROI
      ↓
Select two dates
      ↓
See EO data
      ↓
Click Analyze
      ↓
See numerical results
      ↓
See change on map
      ↓
See charts
      ↓
Ask AI a question
      ↓
Receive grounded AI answer
      ↓
Inspect evidence/source information
```

## Final Frontend Principle

> **Diksha owns the application. Srishti owns the visual/geospatial experience.**

The result should make the underlying **EO + ML + RAG system visually understandable**, not simply display API responses as text.
