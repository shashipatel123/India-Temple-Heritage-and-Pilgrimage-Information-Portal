# Technical Documentation: India Temple Heritage Portal

## 1. System Overview
The India Temple Heritage Portal is a responsive web application designed to serve as a centralized repository for authentic temple information. It focuses on historical significance, pilgrimage logistics, and visitor experience.

## 2. Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Architecture**: Single Page Application (SPA) principles for content rendering from static JSON.
- **Icons**: Font Awesome 6.4.0
- **Typography**: Google Fonts (Marcellus, Inter)

## 3. Data Schema (temples.json)
The application uses a structured JSON format to store temple data.

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | Number | Unique identifier. |
| `name` | String | Official temple name. |
| `location` | String | Full address/location string. |
| `city` | String | Primary city/town. |
| `state` | String | State in India. |
| `deity` | String | Primary presiding deity. |
| `category` | String | Circuit type (e.g., `jyotirlinga`, `south`, `char-dham`). |
| `image` | String | URL to temple image (Local assets in `/Images`). |
| `history` | String | Detailed historical background. |
| `timings` | String | Darshan opening/closing hours. |
| `rituals` | String | Daily pooja schedules. |
| `festivals` | String | Major celebration dates. |
| `route` | String | Transportation guidelines. |
| `facilities` | Object | Nested object for `accommodation`, `transport`, and `rules`. |

## 4. Advanced UI & Models (Phase 1.5)
- **Glassmorphism**: Implemented via `backdrop-filter` on navbar and interactive components for a premium look.
- **Scroll Reveal System**: Intersection Observer-based animation system for staggered content entry.
- **Live Status Model**: Prototype "Darshan Status" and "Weather" metadata added to temple cards and detailed views.
- **Enhanced Design System**: Transition from static HEX to dynamic HSL with global spring-based response variables.

## 5. Future Scalability (Next Phases)
- **Phase 2**: Migration to React.js/Next.js and Node.js backend.
- **Phase 3**: Integration of a real-time database (PostgreSQL/MongoDB) for Admin management.
- **Phase 4**: Interactive maps (Leaflet/Google Maps API) for route planning.
- **Phase 5**: Real-time crowd data integration via external APIs.

---
© 2026 India Temple Heritage & Pilgrimage Portal
