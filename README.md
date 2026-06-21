# PROSIGN.no — Landing Page

Premium LED signage & architectural lighting website for Stavanger, Norway.

## Project Structure

```
prosign_web/build/
├── index.html           # Main landing page
├── css/
│   └── styles.css       # Complete design system & styling
├── js/
│   └── script.js        # Interactions & animations
└── assets/
    └── images/          # Logo files (to be added manually)
```

## Design System

### Colors
- **Cyan**: #00ABBD (primary accent)
- **Indigo**: #374CA0 (secondary accent)
- **Magenta**: #E21B52 (tertiary accent)
- **Dark Background**: #0a0e1a
- **Dark Secondary**: #141820

### Typography
- **Headings**: Cormorant Garamond (serif)
- **Body**: Outfit (sans-serif)
- Both loaded from Google Fonts

### Features
- Dark luxury aesthetic with grain overlay
- Glow effects (cyan/indigo/magenta radiants)
- Checker pattern accents on hover
- Scroll-reveal animations
- Parallax mouse tracking effects
- Mobile-first responsive design

## Sections

1. **Hero** — Full-screen, logo, "Shine On!" tagline, CTA button
2. **Services** — 3 cards with scroll-reveal:
   - LED Channel Letters
   - Neon Signs
   - Architectural Lighting
3. **Contact/Inquiry** — Form with name, company, phone, message
4. **Footer** — Contact info & links

## Setup Instructions

### 1. Add Logo Files
Copy the logo files from `S:\prosign_web\` to `assets/images/`:
- `prosignLogo_white.png` (primary)
- `prosignLogo_white.svg` (optional)
- Fallback files for dark backgrounds if needed

### 2. Local Testing
Open `index.html` directly in a browser or use a local dev server:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server
npx http-server .
```

### 3. Form Backend Integration
Currently, the form logs submissions to console. To integrate with a backend:

1. Set up your endpoint (e.g., `/api/inquiry`)
2. Uncomment the fetch code in `js/script.js` (lines ~42-50)
3. Update endpoint URL as needed

Example backend would receive:
```json
{
  "name": "String",
  "company": "String",
  "phone": "String",
  "message": "String",
  "timestamp": "ISO 8601 timestamp"
}
```

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile-first responsive (tested on 480px+)
- No dependencies or frameworks required

## Next Steps
- [ ] Copy logo files to `assets/images/`
- [ ] Update contact info in footer (phone & email)
- [ ] Set up form backend integration
- [ ] Translate content to Norwegian
- [ ] Test on mobile devices
- [ ] Deploy to hosting

## Performance Notes
- Minimal CSS/JS (~20KB total)
- No external frameworks
- Hardware-accelerated animations
- Lazy loading ready (if images added)
- Google Fonts preconnect for optimal loading

---
Built with care for PROSIGN by Mathias.
