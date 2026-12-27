<!-- project-profile-20261227 -->
<div align="center">
  <h1>TravelBloom · Travel Recommendation</h1>
  <p><strong>A browser-side destination discovery coursework project.</strong></p>
  <p dir="rtl">تمرين JavaScript للبحث عن وجهات سياحية مقترحة.</p>
  <p><a href="#project-at-a-glance">Project at a glance</a></p>
</div>

## Project at a glance

- Search and recommendation interactions using local sample destination data.
- Static browser interface with navigation and responsive layout.
- Contact section is a demonstration, not a booking or delivery service.

| | |
| --- | --- |
| **Stack** | HTML · CSS · Vanilla JavaScript · Local JSON |
| **Visual identity** | Deep blue-green `#0B1F2A`, teal `#0E7490`, turquoise `#22D3EE`, warm paper `#FDF6EC`. |
| **Project status** | Learning project; use a local HTTP server for JSON loading. No live booking service or automated test suite claimed. |

---

## Original project documentation

# Travel Recommendation — JavaScript coursework

A static travel discovery exercise. Search recommendations and explore sample destination data with browser-side JavaScript.

## Files

- `travel_recommendation.html` — interface and navigation
- `travel_recommendation.js` — recommendation search and interaction
- `travel_recommendation_api.json` — local sample data

## View locally

From the repository root:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000/travel_recommendation.html. Use a local server so the JSON fetch works. Try destination searches, an empty or unmatched query, navigation, and the layout on a narrow screen. The contact section is a demonstration, not a verified delivery service.

This is a learning project, not a live booking platform. No automated test suite or separate license is claimed.
