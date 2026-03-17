# Component Hierarchy & Architecture Guide

## 🏗️ Application Structure

```
┌─────────────────────────────────────────┐
│        index.html                       │
│        ↓                                 │
│    main.jsx (React Entry)               │
│        ↓                                 │
│    App.jsx (BrowserRouter)              │
│        ↓                                 │
│    Routes (5 pages)                     │
│        ↓                                 │
│    MainLayout                           │  ← Wraps all content
│  ┌────────────────────────┐             │
│  │                        │             │
│  ↓                        ↓             │
│ Header              <Page Content>       │
│  │                        │             │
│  ├─ Logo              ├─ Hero           │
│  ├─ Nav Links         ├─ Page Body      │
│  └─ CTA Buttons       └─ CTA            │
│                        │             │
│  ↓                        ↓             │
│  Footer                              │
│  │                                      │
│  ├─ Links                              │
│  ├─ Contact Info                       │
│  └─ Social Links                       │
│                                         │
└─────────────────────────────────────────┘
```

---

## 📄 Page Components Breakdown

### Home.jsx
```
Home
├── Hero
│   ├── Title: "Welcome to Our Restaurant"
│   ├── Subtitle: "Experience fine dining..."
│   └── CTA: "Explore Our Menu"
├── Features Section
│   ├── 🍽️ Premium Cuisine Card
│   ├── 👨‍🍳 Expert Chef Card
│   ├── 🥂 Fine Wines Card
│   └── ✨ Ambiance Card
└── CTA Section (Green gradient)
    ├── "Ready to Experience Excellence?"
    ├── Button: "Make a Reservation"
    └── Button: "View Our Menu"
```

### About.jsx
```
About
├── Hero
│   ├── Title: "About Our Restaurant"
│   └── Subtitle: "A legacy of culinary excellence"
├── Story Section (2 columns)
│   ├── Text content
│   └── Placeholder image
├── Values Section (3 cards)
│   ├── Quality
│   ├── Innovation
│   └── Excellence
└── Team Section (3 members)
    ├── Member card (image, name, role)
    ├── Member card
    └── Member card
```

### Menu.jsx
```
Menu
├── Hero
│   ├── Title: "Our Menu"
│   └── Subtitle: "Culinary creations..."
├── Tab Navigation
│   ├── Appetizers (active)
│   ├── Main Courses
│   ├── Desserts
│   └── Drinks
├── Menu Items List
│   ├── Item 1 (name, price, description)
│   ├── Item 2
│   └── Item 3
└── CTA: "Reserve Your Table"
```

### Reservations.jsx
```
Reservations
├── Hero
│   ├── Title: "Make a Reservation"
│   └── Subtitle: "Book your table..."
├── Main Content (2 columns)
│   ├── Info Section
│   │   ├── Hours
│   │   └── Contact Info
│   └── Form Section
│       ├── Full Name
│       ├── Email
│       ├── Phone
│       ├── Date
│       ├── Time
│       ├── Number of Guests
│       └── Submit Button
└── Success Message (on submit)
```

### Contact.jsx
```
Contact
├── Hero
│   ├── Title: "Get in Touch"
│   └── Subtitle: "We'd love to hear from you"
├── Main Content (2 columns)
│   ├── Contact Info Section
│   │   ├── 📍 Location
│   │   ├── 📞 Phone
│   │   ├── ✉️ Email
│   │   └── 🕐 Hours
│   └── Contact Form Section
│       ├── Name
│       ├── Email
│       ├── Subject
│       ├── Message
│       └── Send Button
└── Map Section
    └── Placeholder for Google Maps
```

---

## 🔄 Data Flow Pattern

### For Static Pages (Home, About, Menu)
```
Component renders → Static JSX + CSS → User sees page
```

### For Interactive Forms (Reservations, Contact)
```
User Input → onChange handler → useState updates → Re-render with new values → onSubmit → Success state
```

### For Tab Navigation (Menu)
```
User clicks tab → onClick handler → setActiveTab(name) → Component re-renders with new data
```

---

## 🎯 Component Reusability

### Hero Component
**Used in**: All 5 pages
**Props**:
- `title`: string
- `subtitle`: string
- `backgroundImage`: optional URL
- `ctaText`: string
- `ctaLink`: string/path

**Example**:
```jsx
<Hero 
  title="Welcome"
  subtitle="Experience fine dining"
  ctaText="Book Now"
  ctaLink="/reservations"
/>
```

### Reusable in Future
- Button component (extracted from inline styles)
- Card component (for features, team, menu items)
- Form input component (for all forms)
- Modal component (for confirmations)

---

## 📊 State Management

### Client-side state using React.useState()

**Menu.jsx**
```javascript
const [activeTab, setActiveTab] = useState('appetizers')
// Switch between menu categories
```

**Reservations.jsx**
```javascript
const [formData, setFormData] = useState({
  name, email, phone, date, time, guests
})
// Form data management
```

**Contact.jsx**
```javascript
const [formData, setFormData] = useState({
  name, email, subject, message
})
// Contact form data
```

---

## 🎨 CSS Organization

Each component has paired CSS file:
```
Component.jsx  ├─ Button styles
               ├─ Layout styles
               ├─ Hover/transition effects
Component.css  └─ Responsive breakpoints
```

**CSS Naming Pattern**:
```css
.header { }              /* Component wrapper */
.header-container { }   /* Inner container */
.header-actions { }     /* Specific sections */
.btn-primary { }        /* Utility variants */
```

---

## 🔗 Navigation Flow

```
Header Menu Links
├─ Home (/)
├─ Menu (/menu)
├─ About (/about)
├─ Reservations (/reservations)
└─ Contact (/contact)

CTA Buttons Link to:
├─ Home → Explore Menu → Menu page
├─ Home → Make Reservation → Reservations page
├─ Menu → Reserve Table → Reservations page
├─ Contact → Message received
└─ Reservations → Confirmation
```

---

## 🚀 Scalability Notes

### To Add New Page:
1. Create file: `src/pages/NewPage.jsx`
2. Create styles: `src/pages/NewPage.css`
3. Add route in `App.jsx`: `<Route path="/newpage" element={<NewPage />} />`
4. Add link in `Header.jsx` navigation

### To Extract Components:
1. Create `src/components/Button.jsx`
2. Move button styles to `Button.css`
3. Import and use everywhere

### To Add Backend:
1. Create `src/services/api.js` for API calls
2. Use `useEffect` & `useState` in pages for data fetching
3. Update form submissions to call API

---

## 📝 Best Practices Implemented

✅ Component separation of concerns
✅ Consistent naming conventions
✅ Responsive design with CSS media queries
✅ Reusable Hero component
✅ Form validation support
✅ Semantic HTML structure
✅ Accessibility-friendly markup
✅ Clean state management with hooks
✅ CSS organization parallel to components
✅ Mobile-first design approach

---

## 🔍 File Size Reference

Typical development:
```
Each page component: ~300-400 lines (JSX + logic)
Each component CSS: ~200-300 lines
Reusable components: ~100-200 lines each
App.jsx: ~30 lines (routing)
Total CSS: ~2000+ lines (well-organized)
```

This structure allows for easy maintenance and scaling!
