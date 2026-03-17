# Restaurant Website - Project Structure

## 📁 Folder Organization

```
src/
├── components/          # Reusable components
│   ├── Header.jsx       # Navigation header with logo and menu
│   ├── Header.css
│   ├── Footer.jsx       # Footer with links and info
│   ├── Footer.css
│   ├── Hero.jsx         # Hero banner section
│   └── Hero.css
│
├── pages/              # Page components
│   ├── Home.jsx        # Landing page with features & CTA
│   ├── Home.css
│   ├── About.jsx       # About, values, team sections
│   ├── About.css
│   ├── Menu.jsx        # Menu with tabs and items
│   ├── Menu.css
│   ├── Reservations.jsx # Booking form
│   ├── Reservations.css
│   ├── Contact.jsx     # Contact form and info
│   └── Contact.css
│
├── layouts/            # Layout wrapper components
│   ├── MainLayout.jsx  # Header + Content + Footer wrapper
│   └── MainLayout.css
│
├── assets/             # Static assets
│   ├── images/        # Image directory
│   └── react.svg
│
├── App.jsx             # Main app component with routing
├── App.css             # Global styles
├── main.jsx            # React entry point
└── index.css           # Global CSS reset
```

## 🎨 Color Scheme

- **Primary**: #00a86b (Green)
- **Secondary**: #008b54 (Dark Green)
- **Text**: #333 (Dark Gray)
- **Light BG**: #fafafa (Light Gray)
- **Border**: #e5e5e5

## 📋 Pages Included

1. **Home** - Features section with CTA buttons
2. **About** - Story, values, and team members
3. **Menu** - Tab-based menu with categories
4. **Reservations** - Booking form with validation
5. **Contact** - Contact form and business info

## ✨ Features

- ✅ Responsive design (mobile & desktop)
- ✅ Clean navigation bar
- ✅ Hero sections on each page
- ✅ Form handling with React hooks
- ✅ Smooth scroll behavior
- ✅ Modern, light design
- ✅ Reusable components
- ✅ Tab navigation for menu
- ✅ Footer with social links

## 🚀 Component Structure

### Reusable Components
- **Header**: Navigation, logo, brand name, CTA buttons
- **Footer**: Quick links, contact info, social links
- **Hero**: Customizable banner with title, subtitle, CTA
- **MainLayout**: Common layout wrapper for all pages

### State Management
- **Menu.jsx**: Uses `useState` for tab switching
- **Reservations.jsx**: Form state management
- **Contact.jsx**: Contact form state

## 📱 Responsive Breakpoint

- Desktop: Full layout
- Tablet: Adjusted grid columns
- Mobile: Single column, hidden desktop navigation

## 🎯 How to Use

1. Navigate with the header menu
2. Each page has its own Hero section
3. Forms submit with validation
4. Mobile-friendly on all devices

## 📝 Customization Tips

- Change colors in CSS files
- Replace placeholders with real images in `assets/images/`
- Update logo and brand name in Header.jsx
- Add real menu items in Menu.jsx
- Connect forms to backend API
