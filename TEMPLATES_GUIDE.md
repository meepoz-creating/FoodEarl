# Templates Guide

This guide will help you understand and customize the modular template structure.

## Template Architecture

The application uses Flask's Jinja2 templating system with a modular structure:

### 1. Base Template (`base.html`)
The foundation of all pages. Contains:
- HTML document structure
- Meta tags and links
- Header and footer includes
- JavaScript includes
- Content block for child templates

**To customize:** Edit layout structure, add global elements, or modify includes.

### 2. Main Page (`index.html`)
Extends the base template and includes all sections:
```jinja2
{% extends "base.html" %}
{% include 'sections/hero.html' %}
```

**To customize:** Add, remove, or reorder sections.

### 3. Partials (`partials/`)
Reusable components included in multiple places:

#### Header (`header.html`)
- Logo and branding
- Navigation menu
- Cart and theme toggle
- Mobile menu toggle button

#### Footer (`footer.html`)
- Company information
- Quick links
- Social media icons
- Contact information

### 4. Sections (`sections/`)
Individual page sections, each in its own file:

#### Hero Section (`hero.html`)
- Main headline
- Call-to-action button
- Hero image
**Classes:** `.hero`, `.hero__text`, `.hero__image`

#### About Section (`about.html`)
- About us content
- Image
**Classes:** `.about`, `.about__image`

#### Menu Section (`menu.html`)
- Food item cards
- Grid of menu items
- Add to cart buttons
**Classes:** `.menu`, `.cards`, `.card`, `.card__body`

#### Gallery Section (`gallery.html`)
- Photo grid
- Food images
**Classes:** `.gallery`, `.gallery__grid`

#### Reviews Section (`reviews.html`)
- Customer testimonials
- Star ratings
- Avatar images
**Classes:** `.review`, `.reviews`, `.review__card`, `.avatar`

#### Order Section (`order.html`)
- Order form
- Customer information fields
- Item selection
**Classes:** `.order`, `.order__form`, `.form__grid`

#### Team Section (`team.html`)
- Team member profiles
- Photos and names
- Roles
**Classes:** `.team`, `.team__grid`, `.member`

## How to Edit Templates

### Adding a New Section

1. Create a new file in `templates/sections/`:
   ```html
   <section id="your-section" class="your-section">
       <div class="container">
           <h2>Your Section</h2>
           <!-- Your content -->
       </div>
   </section>
   ```

2. Include it in `index.html`:
   ```jinja2
   {% include 'sections/your-section.html' %}
   ```

3. Add styles in `static/css/styles.css`:
   ```css
   .your-section { /* Your styles */ }
   ```

### Modifying an Existing Section

Simply open the corresponding file in `templates/sections/` and make your changes. The section will update automatically across all pages.

### Changing Navigation

Edit `templates/partials/header.html` to:
- Change logo text
- Add/remove nav links
- Modify cart or theme toggle

### Styling

All CSS is in `static/css/styles.css`. The file is organized by section:
- Base styles
- Nav styles
- Hero styles
- About styles
- Menu/Cards styles
- Gallery styles
- Review styles
- Order styles
- Team styles
- Footer styles
- Responsive styles

### JavaScript Functionality

All JavaScript is in `static/js/main.js`. Currently includes:
- Mobile nav toggle
- Active link highlighting
- Theme toggle
- Cart counter
- Order form submission

## Best Practices

1. **Consistency**: Follow the existing class naming convention (BEM-like)
2. **Modularity**: Keep each section in its own file
3. **Reusability**: Put common elements in partials
4. **Responsiveness**: Test on mobile, tablet, and desktop
5. **Accessibility**: Include alt text for images, proper headings

## Example: Adding a Newsletter Section

### 1. Create the section file
`templates/sections/newsletter.html`:
```html
<section class="newsletter">
    <div class="container">
        <h2>Subscribe to Our Newsletter</h2>
        <form>
            <input type="email" placeholder="Enter your email">
            <button class="btn">Subscribe</button>
        </form>
    </div>
</section>
```

### 2. Include in index.html
```jinja2
{% include 'sections/newsletter.html' %}
```

### 3. Add styles
```css
.newsletter {
    padding: 3rem 0;
    text-align: center;
    background: var(--brand);
}
```

That's it! Your section is now part of the site.

## Tips

- Use CSS variables (`var(--brand)`) for theming
- Test the mobile menu on different screen sizes
- Keep images optimized for web
- Use semantic HTML elements (`<section>`, `<nav>`, `<header>`, `<footer>`)
- Maintain consistent spacing with `.container` and `.grid` classes
