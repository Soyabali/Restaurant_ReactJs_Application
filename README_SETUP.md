# Restaurant Website - React Application

## 🎯 Project Overview

A modern, responsive restaurant website built with React and Vite. The application features a clean folder structure with reusable components, multiple pages, and a professional design inspired by the James Beard Foundation.

---

## 📦 What Has Been Created

### **Folder Structure**
```
src/
├── components/       # Reusable UI components
├── pages/           # Page-specific components
├── layouts/         # Layout wrappers
├── assets/          # Static files
├── App.jsx          # Main routing component
└── index.css        # Global styles
```

### **5 Complete Pages**

1. **🏠 Home Page** (`/`)
   - Hero banner
   - Features section (4 cards)
   - Call-to-action buttons
   - Premium cuisine, wine, and ambiance highlights

2. **📖 About Page** (`/about`)
   - Story section with image
   - Values section (3 cards)
   - Team section with member profiles
   - Professional testimonials

3. **🍽️ Menu Page** (`/menu`)
   - Tab-based navigation (Appetizers, Mains, Desserts, Drinks)
   - Menu items with descriptions and prices
   - Responsive layout

4. **🪑 Reservations Page** (`/reservations`)
   - Form with validation
   - Date & time picker
   - Guest count selector
   - Success confirmation message
   - Contact information section

5. **📧 Contact Page** (`/contact`)
   - Contact form
   - Business hours
   - Contact information
   - Map placeholder section

---

## 🎨 Design Features

- **Color Scheme**: Light modern theme with green accents (#00a86b)
- **Typography**: Mix of system fonts (body) and Georgia serif (headings)
- **Responsive**: Mobile-first design with tablet and desktop breakpoints
- **Animations**: Smooth hover effects and transitions
- **Forms**: Full form handling with React hooks

---

## 🚀 Getting Started

### View the Application
The development server is already running at **http://localhost:5173/**

### Project Structure Details

```
Components (Reusable):
├── Header.jsx      → Navigation bar with logo and menu
├── Footer.jsx      → Footer with links and social
├── Hero.jsx        → Customizable hero section
└── MainLayout.jsx  → Wrapper layout

Pages (Unique):
├── Home.jsx        → Landing page
├── About.jsx       → About company
├── Menu.jsx        → Food menu
├── Reservations.jsx → Booking form
└── Contact.jsx     → Contact form
```

---

## 💻 Component Architecture

### **Reusable Components**

#### Header Component
```jsx
// Features:
- Sticky navigation
- Responsive menu
- Logo/brand name
- CTA buttons (Sign Up, Reserve Now)
- Hover effects on nav links
```

#### Hero Component
```jsx
// Props: title, subtitle, backgroundImage, ctaText, ctaLink
// Used on: Every page for consistent top section
// Features: Customizable content, background image support
```

#### Footer Component
```jsx
// Features:
- Quick links to all pages
- Contact information
- Social media links
- Copyright notice
```

### **Page Components**

Each page is built with:
- Hero section at the top
- Page-specific content
- Responsive grid layouts
- Call-to-action sections

---

## 📝 File-by-File Breakdown

### **src/components/**
| File | Purpose |
|------|---------|
| Header.jsx / .css | Main navigation (sticky header) |
| Footer.jsx / .css | Footer with links and social |
| Hero.jsx / .css | Reusable hero banner section |

### **src/pages/**
| File | Purpose |
|------|---------|
| Home.jsx / .css | Landing page with features |
| About.jsx / .css | Company story and team |
| Menu.jsx / .css | Restaurant menu with tabs |
| Reservations.jsx / .css | Booking form |
| Contact.jsx / .css | Contact form and info |

### **src/layouts/**
| File | Purpose |
|------|---------|
| MainLayout.jsx / .css | Header + Content + Footer wrapper |

---

## 🔧 How to Customize

### Change Colors
Edit these files to match your brand:
```css
/* Primary color: #00a86b */
/* Secondary color: #008b54 */
```

### Update Logo/Brand Name
Edit `src/components/Header.jsx`:
```jsx
<h1>Your Restaurant Name</h1>
```

### Add Menu Items
Edit `src/pages/Menu.jsx` - Update the `menuItems` object

### Update Contact Information
Edit footer, contact, and reservations pages with your actual details

### Add Images
Place images in `src/assets/images/` and reference in components

---

## 📱 Responsive Behavior

- **Desktop**: Full navigation, multi-column grids
- **Tablet**: Adjusted spacing, simpler navigation
- **Mobile**: Single column, stacked layout, hidden desktop menu

---

## 🎯 Available Routes

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About |
| `/menu` | Menu |
| `/reservations` | Reservations |
| `/contact` | Contact |

---

## 📦 Dependencies

Already installed:
- `react` ^19.2.0
- `react-dom` ^19.2.0
- `react-router-dom` (newly added for routing)

Dev dependencies:
- `vite` ^7.3.1
- `@vitejs/plugin-react` ^5.1.1
- `eslint` & related packages

---

## 🏃 Running the Project

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview build
npm run preview

# Lint code
npm lint
```

---

## ✅ Quality Features

✨ **Component-Based**: Reusable, modular components
📱 **Responsive**: Mobile-first design approach
🎨 **Modern Design**: Light theme with green accents
⚡ **Fast**: Built with Vite for instant HMR
📝 **Forms**: Validation and state management
🔄 **Routing**: Clean navigation with React Router
♿ **Semantic HTML**: Proper markup for accessibility

---

## 🚀 Next Steps

1. **Add Images**: Replace placeholder images in `assets/images/`
2. **Backend Integration**: Connect forms to your backend API
3. **Real Data**: Update menu, team, and content with real information
4. **Deployment**: Build and deploy to hosting (Vercel, Netlify, etc.)
5. **SEO**: Add metadata and page titles
6. **Analytics**: Add tracking code

---

## 📚 Resources

- [React Docs](https://react.dev)
- [React Router Docs](https://reactrouter.com)
- [Vite Docs](https://vite.dev)
- [CSS Best Practices](https://developer.mozilla.org/en-US/docs/Learn/CSS)

---

## 💡 Tips for Expansion

- Add more reusable components (Button, Card, etc.)
- Create a components library
- Add state management (Context API or Redux)
- Implement actual API calls
- Add authentication for admin panel
- Create an events/news section
- Add testimonials carousel

---

**Your startup application is ready to go! 🎉**
