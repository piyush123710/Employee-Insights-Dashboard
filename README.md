# 🚀 Insighter: Employee Insights Dashboard

A cinematic, high-performance 4-screen React dashboard. Built with **Zero UI Libraries**, custom virtualization, and native browser APIs.

### 📦 Submission Metadata
- **Source Code**: [GitHub Repository](https://github.com/your-username/employee-insights-dashboard)
- **Credentials**: `testuser` | `Test123`

---

## 📐 Virtualization Math

To handle 1,200+ records at 60fps with zero libraries:
1. **Calculate Visible Indices**:
   - `startIndex = floor(scrollTop / rowHeight)`
   - `endIndex = startIndex + ceil(viewportHeight / rowHeight) + buffer`
2. **Ghost Scrolling**:
   - A `spacer` div is set to `totalRows * rowHeight` to create native scrollbars.
3. **Translational Positioning**:
   - The visible row container uses `transform: translateY(startIndex * rowHeight)` to stay aligned with the scroll position.

---

## 🐛 Intentional Bug Documentation

As per the assignment requirements, a specific engineering flaw has been introduced:

1. **What is it?**  
   A **Stale Closure** bug within the virtualization logic. The scroll handler is memoized using `useCallback` but lacks proper dependencies.
2. **Where is it?**  
   In [useVirtualization.js](file:///c:/Employee%20Insights%20Dashboard/src/hooks/useVirtualization.js) within the `handleScroll` function.
3. **Why did you choose it?**  
   Stale closures are a classic React performance pitfall. It demonstrates a deep understanding of the React lifecycle and how closures capture scope, showing that even high-performance custom engines require careful dependency management.

---

## 🗝 Key Constraints

- **[x] Zero UI Libraries**: No MUI, AntD, or Bootstrap. Built with raw Tailwind.
- **[x] Custom Virtualization**: Math-based rendering logic from scratch.
- **[x] Identity Verification**: Native Camera API (getUserMedia) + Canvas "Blob" merge.
- **[x] SVG-Only Charts**: Salary distribution rendered via raw SVG `<rect>` elements.
- **[x] Manual Mapping**: Custom JSON-based coordinate mapping for Leaflet visualization.

---

## 🛠 Getting Started

1. `npm install`
2. `npm run dev`