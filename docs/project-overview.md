# Project Overview

This document provides a detailed overview of the portfolio website project structure and how to customize it.

## Project Structure

```
portfolio-website/
├── public/              # Static assets (index.html, favicon, etc.)
├── src/
│   ├── components/      # React components
│   │   ├── About.tsx    # About Me section
│   │   ├── Contact.tsx  # Contact form section
│   │   ├── Footer.tsx   # Footer component
│   │   ├── Header.tsx   # Navigation header (if applicable)
│   │   ├── Hero.tsx     # Hero/Introduction section
│   │   └── Projects.tsx # Projects showcase section
│   ├── pages/           # Page components (if using routing)
│   ├── styles/          # Global styles
│   │   └── globals.css  # Main CSS file with variables and utility classes
│   ├── App.tsx          # Main application component
│   └── index.tsx        # Entry point
├── package.json         # Project dependencies and scripts
└── README.md            # Project documentation
```

## Customization Guide

### Changing Colors

The project uses CSS variables for theming. You can find these variables in `src/styles/globals.css` under the `:root` selector.

```css
:root {
  --bg-primary: #0f172a;       /* Main background color */
  --accent-primary: #38bdf8;   /* Primary accent color */
  /* ... other variables */
}
```

To change the color scheme, simply update the hex codes for these variables.

### Updating Content

- **Personal Information**: Edit `src/components/Hero.tsx` and `src/components/About.tsx`.
- **Projects**: The projects list is defined as an array in `src/components/Projects.tsx`. You can add, remove, or modify objects in the `projectList` array.
- **Social Links**: Update the links in `src/components/Footer.tsx` and `src/components/Contact.tsx`.

### Adding New Components

1.  Create a new file in `src/components/` (e.g., `Blog.tsx`).
2.  Define your React component.
3.  Import and use it in `src/App.tsx`.

## Deployment

Refer to the `README.md` file for detailed instructions on how to deploy this project to GitHub Pages.
