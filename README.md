# WCB Manitoba Document & PDF Generator

Pixel-perfect HTML, CSS, and JavaScript generator for the Workers Compensation Board of Manitoba forms:
1. **Worker Progress Report** (3 Pages)
2. **Medical & Travel Expense Request** (2 Pages)

## Features
- **Exact Layout & Formatting**: Matches WCB Manitoba forms, headers, logo, contact info, claim boxes, form underline fills, checkboxes, tables, page breaks, and footers.
- **Font Pairing**: Uses clean sans-serif typography for document headers/metadata and classic serif typography for body content and form responses.
- **Dynamic JSON Data Engine**: Change any property in the live JSON editor or pass custom JSON data to instantly update the document view.
- **PDF Export & Print Support**: Standard `@media print` rules configured for Letter size printing directly from the browser (`Ctrl+P` / `Cmd+P` or clicking **Print / Save PDF**).

## Quick Start
Open `index.html` in any web browser, or launch a local web server:

```bash
# Optional: Using Python built-in HTTP server
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Directory Structure
- `index.html` - Interactive application shell with tab controls and live JSON editor.
- `css/styles.css` - Letter page layout, WCB branding, form controls, tables, and print styles.
- `js/logo.js` - SVG logo renderer for Workers Compensation Board of Manitoba.
- `js/sample-data.js` - Pre-loaded JSON datasets matching the attached reference PDFs.
- `js/app.js` - Core rendering engine, data binding, and print manager.
