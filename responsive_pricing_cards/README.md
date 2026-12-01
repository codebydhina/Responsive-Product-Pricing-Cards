# Planora – Responsive Product Pricing Cards

A modern SaaS pricing page built with HTML, CSS, and vanilla JavaScript. It features three responsive pricing cards and an interactive monthly/yearly billing switch.

## Features

- Three pricing plans: Starter, Professional, and Business
- Monthly and yearly billing toggle
- Automatic price and billing-note updates
- Clickable monthly/yearly options and plan-selection feedback
- Popular and Best Value ribbon badges
- Card hover and selected states with reduced-motion support
- Responsive layout for desktop, tablet, and narrow mobile screens
- Accessible billing switch, keyboard-friendly buttons, and live selection announcements

## Project structure

```text
responsive_pricing_cards/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to run in VS Code

1. Download and extract the ZIP file.
2. Open the extracted `responsive_pricing_cards` folder in VS Code.
3. Open `index.html`.
4. Right-click and select **Open with Live Server** (if the Live Server extension is installed).

You can also open `index.html` directly in a web browser. No backend or package installation is required.

## Concepts used

- **HTML:** semantic page structure and pricing-card content
- **CSS:** Grid, responsive media queries, transitions, transforms, ribbons, and hover states
- **JavaScript:** DOM selection, event listeners, data attributes, and dynamic text updates
- **Accessibility:** switch role, `aria-checked`, labels, and keyboard interaction

## Customization

Edit the `data-monthly` and `data-yearly` values in `index.html` to change plan prices. Update the plan names, descriptions, and feature lists to suit your project.

## Note

Plan names, features, and prices are sample UI content for demonstration purposes.
