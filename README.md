# Hydra VR Landing Page (v3 — Desktop + Mobile Figma)

Responsive, zero-dependency landing page for **Hydra VR** with optimized real photography (`images/`) and a dedicated mobile layout matching the `Hydra-Mobile` Figma design (`<= 767px`).

## What Changed in v3 (Mobile Layout)

- **Hero:** Reversed order so the VR image sits on top, followed by the centered headline and full-width pill button (paragraph and arrow hidden on mobile).
- **Contact Bar Carousel:** Single pill bar cycling through Location, Phone, and Email with outline `<` / `>` buttons and touch swipe.
- **Introduction & About:** Centered heading, image, body copy, and centered button (redundant subheading and intro lead hidden on mobile).
- **Services Carousel:** Single card at a time (`Simulation`, `Education`, `Self Care`, `Outdoor`) with overlapping gradient `<` / `>` buttons, touch swipe, and modal integration.
- **Technologies & Partner Carousel:** Compact mobile banner with single monochrome logo slider (`VIVE` initial slide, cycling through all four partners with `<` / `>` buttons and touch swipe).
- **Process Carousel:** Single step circle (`01`–`04`) at a time with flanking `<` / `>` buttons around the step title and touch swipe.
- **Join Hydra Form:** Stacked single-column pill inputs with a two-line subtitle and wide submit button.
- **Footer:** Centered Hydra emblem, social icons row, CTA button, and stacked copyright line (middle link columns remain accessible via the mobile drawer menu).

## Project Structure

```text
hydra-vr-landing-page-v3/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/             # 8 optimized WebP & PNG assets (~68.2 KB total)
├── .gitignore
└── README.md
```

## Deploy to GitHub Pages

1. Extract `hydra-vr-landing-page-v3.zip`.
2. Upload the **contents** inside `hydra-vr-landing-page-v3/` to the root of your GitHub repository.
3. Enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.
