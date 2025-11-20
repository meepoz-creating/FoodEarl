# Food Ordering Web Application

A modern, responsive food ordering web application built with Flask, featuring a modular template structure for easy customization.

## Features

- 🎨 Modern, beautiful UI with dark mode support
- 📱 Fully responsive design
- 🛒 Shopping cart functionality
- 📝 Order form with backend integration
- 🎯 Modular template structure for easy editing
- 🌙 Theme toggle with persistent storage

## Project Structure

```
Web.py/
├── app.py                          # Flask application
├── requirements.txt                # Python dependencies
├── data/                           # Order data storage
├── templates/
│   ├── base.html                   # Base template with layout
│   ├── index.html                  # Main page
│   ├── partials/                   # Reusable partials
│   │   ├── header.html            # Navigation header
│   │   └── footer.html            # Footer section
│   └── sections/                   # Page sections
│       ├── hero.html              # Hero section
│       ├── about.html             # About section
│       ├── menu.html              # Menu cards
│       ├── gallery.html           # Image gallery
│       ├── reviews.html           # Customer reviews
│       ├── order.html             # Order form
│       └── team.html              # Team members
└── static/
    ├── css/
    │   └── styles.css             # All styles
    └── js/
        └── main.js                # All JavaScript
```

## Getting Started

### Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the application:
```bash
python app.py
```

Or on Windows:
```bash
py app.py
```

3. Open your browser and navigate to:
```
http://127.0.0.1:5000
```

## Customization Guide

### Editing Sections

Each section is in its own template file for easy editing:

- **Hero Section**: Edit `templates/sections/hero.html`
- **About Section**: Edit `templates/sections/about.html`
- **Menu Items**: Edit `templates/sections/menu.html`
- **Gallery**: Edit `templates/sections/gallery.html`
- **Reviews**: Edit `templates/sections/reviews.html`
- **Order Form**: Edit `templates/sections/order.html`
- **Team**: Edit `templates/sections/team.html`

### Editing Header and Footer

- **Navigation**: Edit `templates/partials/header.html`
- **Footer**: Edit `templates/partials/footer.html`

### Styling

All CSS is in `static/css/styles.css`. The styles use CSS variables for easy theming:

```css
:root {
    --bg: #ffffff;
    --text: #111111;
    --brand: #f7b500;
    /* ... */
}
```

### JavaScript Functionality

All JavaScript is in `static/js/main.js` including:
- Mobile navigation toggle
- Active link highlighting on scroll
- Theme toggle
- Shopping cart counter
- Order form submission

## API Endpoints

- `GET /` - Main page
- `POST /api/orders` - Submit an order
- `GET /healthz` - Health check

## Technologies Used

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript
- **Styling**: CSS Grid, Flexbox, CSS Variables
- **Fonts**: Poppins (Google Fonts)

## License

MIT License - feel free to use this project for your own purposes!
# Foodhub
# Foodhub
