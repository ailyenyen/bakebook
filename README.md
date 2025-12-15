# 🥐 BakeBook - Where Bakers Showcase Their Craft

A modern, fully-functional web platform where bakers can share recipes, showcase their creations, and leverage smart baking tools to make recipes more accessible and cost-efficient.

## 📋 Table of Contents
- [Features](#features)
- [Design System](#design-system)
- [File Structure](#file-structure)
- [Getting Started](#getting-started)
- [Core Features](#core-features)
- [Smart Baking Tools](#smart-baking-tools)
- [Assets Requirements](#assets-requirements)

---

## ✨ Features

### 1. **Recipe Showcase & Upload**
- Bakers can create profiles and upload recipes
- Display recipes with photos, ingredients, steps, and baking notes
- Showcase finished products in a gallery format
- Each recipe shows difficulty level, ratings, and reviews

### 2. **Community Interaction**
- **Like/Favorite Recipes** - Save recipes for later
- **Rating System** - 1-5 star ratings displayed prominently
- **Reviews & Feedback** - Community reviews on recipes
- **Follow Creators** - Subscribe to favorite bakers' work
- **Personal Cookbook** - Save recipes to your collection

### 3. **Smart Baking Tools** (Main UVP)
The platform includes four essential tools:

#### **Unit Conversion**
- Auto-convert between:
  - Cups ↔ Grams (for flour, sugar, butter, cocoa, chocolate chips)
  - Teaspoons/Tablespoons ↔ Grams
  - ml ↔ Cups
  - Temperature conversions (°C ↔ °F)
  - Baking pan size conversions (advanced)

#### **Scalable Recipes**
- Easily halve recipes
- Double recipes
- Scale to any number of servings
- All ingredient quantities adjust dynamically

#### **Ingredient Cost Estimator**
- Input local ingredient prices
- Calculate:
  - Cost per ingredient
  - Total recipe cost
  - Cost per serving
  - Profit margin suggestions (for home bakers)

#### **Ingredient Substitutions**
- View standard ingredients
- Smart suggestions for common substitutes
  - Example: "No buttermilk? Use 1 cup milk + 1 tbsp vinegar"
- Automated substitution library

### 4. **Recipe Explorer**
Browse recipes filtered by:
- Difficulty level (Easy, Medium, Hard)
- Baking type (Bread, Cakes, Cookies, Pastries)
- Ingredients on hand
- Dietary needs (Gluten-free, Dairy-free, Vegan)
- Cost range
- User rating

### 5. **Creator Profiles**
Each baker has:
- Recipe portfolio showcase
- Follower count
- Reviews and feedback
- Profile statistics

---

## 🎨 Design System

### **Color Palette**
| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Red | #8C1007 | Headers, CTAs, Primary elements |
| Dark Red | #3E0703 | Navigation, Footer |
| Cream | #FFF7E1 | Section backgrounds |
| Text Dark | #333333 | Primary text |
| Text Light | #666666 | Secondary text |

### **Typography**
- **Logo & Headers**: Source Serif Pro (Black Italic)
- **Buttons & Navigation**: Roboto (Regular/Bold)
- **Body Text**: Inter (Regular/Italic)

### **Font Links**
All fonts are loaded from Google Fonts in the HTML file.

---

## 📁 File Structure

```
bakebook/
├── index.html              # Main HTML file
├── styles.css             # Complete styling (responsive)
├── script.js              # JavaScript functionality
├── assets/
│   ├── bakebook LOGO.png
│   ├── Hero section bg.png
│   ├── about design/
│   │   ├── large-img.png
│   │   ├── grid-1.png
│   │   ├── grid-2.png
│   │   ├── grid-3.png
│   │   └── grid-4.png
│   ├── recipe img/
│   │   ├── chocolate-chip-banana.png
│   │   ├── gluten-free-cinnamon.png
│   │   ├── peanut-butter-tarts.png
│   │   └── crunchy-chocolate.png
│   └── creators/
│       ├── jenna.png
│       ├── sarah.png
│       └── tessa.png
└── README.md              # This file
```

---

## 🚀 Getting Started

### Installation
1. **Clone or extract** the bakebook folder to your desired location
2. **Ensure all assets** are in the `assets/` folder (see below)
3. **Open `index.html`** in a modern web browser
   - Simply double-click the file, or
   - Use a local server: `python -m http.server 8000` (then visit `localhost:8000`)

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### No Build Tools Required
This is a vanilla HTML/CSS/JavaScript project - no npm, webpack, or build process needed!

---

## 🔧 Core Features Implementation

### Navigation Bar
- Sticky navigation with logo and menu
- Icons for search, favorites, and account
- Responsive hamburger menu on mobile

### Hero Section
- Full-width banner with background image
- Overlay for text readability
- Call-to-action "DISCOVER" button

### About Section
- Two-column layout with text and image gallery
- Large featured image + 4 grid images
- "JOIN US" call-to-action

### Recipe Discovery
- Dynamic recipe filtering by:
  - Difficulty
  - Type
  - Dietary restrictions
  - Search keywords
- Recipe cards with images, titles, and ratings
- Click to view full recipe details in modal

### Creators Section
- Profile cards with:
  - Avatar image
  - Creator name & handle
  - Recipe count & follower count
- Hover effects for interactivity

### Smart Tools Section
- 4-card grid explaining each tool:
  1. Unit Conversion
  2. Scalable Recipes
  3. Cost Estimator
  4. Ingredient Substitutions

---

## 🛠️ Smart Baking Tools

### Unit Conversion Tool
```javascript
// Access temperature conversion
conversions.temperature.celsius_to_fahrenheit(350) // Returns 662°F
```

**Presets Available:**
- Flour: 1 cup = 125g
- Sugar: 1 cup = 200g
- Butter: 1 cup = 240g
- Cocoa powder: 1 cup = 125g
- Chocolate chips: 1 cup = 175g

### Scaling Tool
Users can:
- Click "Halve" to reduce recipe by 50%
- Click "Double" to increase recipe by 100%
- Enter custom servings for any scale factor

### Cost Estimator
- Input individual ingredient costs
- Calculates total cost
- Shows cost per serving
- Can calculate profit margins

### Substitution Library
```javascript
substitutions = {
    "buttermilk": ["milk + vinegar", "milk + lemon juice", "yogurt"],
    "milk": ["almond milk", "oat milk", "coconut milk"],
    "butter": ["coconut oil", "vegetable oil", "applesauce"],
    // ... and more
}
```

---

## 📦 Assets Requirements

All image assets must be placed in the `assets/` folder:

### **Required Image Files:**

**Main Assets:**
- `bakebook LOGO.png` - Logo file (recommended: 200x100px)
- `Hero section bg.png` - Full-width hero background (recommended: 1920x600px)

**About Section Images:**
- `about design/large-img.png` - Large featured image (600x300px)
- `about design/grid-1.png` - Grid image (300x300px)
- `about design/grid-2.png` - Grid image (300x300px)
- `about design/grid-3.png` - Grid image (300x300px)
- `about design/grid-4.png` - Grid image (300x300px)

**Recipe Images:**
- `recipe img/chocolate-chip-banana.png` - Recipe card image (300x300px)
- `recipe img/gluten-free-cinnamon.png` - Recipe card image (300x300px)
- `recipe img/peanut-butter-tarts.png` - Recipe card image (300x300px)
- `recipe img/crunchy-chocolate.png` - Recipe card image (300x300px)

**Creator Images:**
- `creators/jenna.png` - Creator profile (200x200px, circular)
- `creators/sarah.png` - Creator profile (200x200px, circular)
- `creators/tessa.png` - Creator profile (200x200px, circular)

### Image Specifications:
- **Format**: PNG or JPG
- **Quality**: Minimum 72 DPI, optimized for web
- **Profile Images**: Should work well cropped in circles
- **Recipe Images**: Should have good composition for cards

---

## 💻 Customization

### Adding New Recipes
Edit the `recipes` array in `script.js`:

```javascript
const recipes = [
    {
        id: 5,
        name: "Your Recipe Name",
        type: "bread", // bread, cakes, cookies, pastries
        difficulty: "easy", // easy, medium, hard
        dietary: "gluten-free", // or empty string
        rating: 4.8,
        reviews: 200,
        image: "assets/recipe img/your-image.png",
        description: "Recipe description here",
        ingredients: ["ingredient 1", "ingredient 2"],
        steps: ["step 1", "step 2"]
    }
];
```

### Adding New Creators
Edit the `creators` array in `script.js`:

```javascript
const creators = [
    {
        id: 4,
        name: "New Creator",
        handle: "@handle",
        image: "assets/creators/new-creator.png",
        recipes: 15,
        followers: 1500
    }
];
```

### Adding Substitutions
Extend the `substitutions` object in `script.js`:

```javascript
const substitutions = {
    // ... existing substitutions
    "egg": ["flax seed + water", "chia seed + water", "banana"]
};
```

---

## 🎯 JavaScript Functionality

### Key Functions:

| Function | Purpose |
|----------|---------|
| `renderRecipes(array)` | Display recipe cards |
| `renderCreators(array)` | Display creator cards |
| `openRecipeModal(recipe)` | Open recipe details modal |
| `applyFilters()` | Filter recipes by criteria |
| `showUnitConversion(recipe)` | Display conversion tool |
| `showScalingTool(recipe)` | Display scaling tool |
| `showCostEstimator(recipe)` | Display cost calculator |
| `convertTemp()` | Convert temperature units |
| `calculateCost()` | Calculate recipe cost |

---

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- **Desktop**: 1200px and up
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

Features:
- Flexible grid layouts
- Stacked navigation on mobile
- Touch-friendly buttons
- Optimized images

---

## 🔗 Figma Link
View the complete design prototype: [Figma Prototype](https://www.figma.com/proto/naVhlHjgnBquAqRpV8KFxu/HCI-midterms?node-id=252-4&t=GmLNqxDbLa5iOeqE-1&scaling=min-zoom&content-scaling=fixed&page-id=247%3A2)

---

## 📝 Notes

- **No Backend Required**: This is a static frontend demonstration. For production, connect to a backend database
- **Sample Data**: The recipes and creators shown are examples. Replace with real data
- **Modal Interactions**: Tool buttons in the modal are interactive demonstrations
- **CSS Variables**: All colors use CSS custom properties for easy theme changes

---

## 🎓 Best Practices Used

✅ Semantic HTML5  
✅ Mobile-first responsive design  
✅ CSS Grid & Flexbox layouts  
✅ Vanilla JavaScript (no dependencies)  
✅ Accessibility considerations  
✅ Smooth animations and transitions  
✅ Clean code structure  
✅ Comprehensive comments  

---

## 📄 License

This project is created for educational purposes.

---

## 🤝 Support

For questions or modifications, refer to the commented code sections in:
- `styles.css` - CSS styling guide
- `script.js` - JavaScript functionality guide
- `index.html` - HTML structure guide

---

**Made with ❤️ for bakers, by bakers.**
