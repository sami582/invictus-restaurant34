# INVICTUS RESTAURANT Website - Project Outline

## File Structure
```
/mnt/okcomputer/output/
├── home.html              # Main landing page
├── about.html             # Restaurant story and team
├── menu.html              # Interactive menu with search
├── reservation.html       # Booking form system
├── gallery.html           # Image gallery with lightbox
├── contact.html           # Contact info and map
├── main.js                # All JavaScript functionality
└── resources/             # Local assets folder
    ├── hero-bg.jpg        # Hero background image
    ├── chef-portrait.jpg  # Chef Karim M'halla portrait
    ├── restaurant-*.jpg   # Restaurant interior images
    ├── food-*.jpg         # Menu item photos
    └── gallery-*.jpg      # Gallery images
```

## Page-by-Page Breakdown

### 1. home.html - Main Landing Page
**Purpose**: Create powerful first impression and drive conversions

**Sections**:
- **Navigation Bar**: Fixed header with logo and menu links
- **Hero Section**: 
  - Background: High-quality restaurant interior image
  - Typewriter animation: "Experience Mediterranean Excellence"
  - Subtitle: "Chef Karim M'halla's culinary masterpiece in Sousse"
  - CTA Button: "Reserve Your Table" → reservation.html
- **Featured Story**: Brief introduction to restaurant's unique value
- **Signature Dishes Carousel**: Infinite scroll of featured menu items
- **Reservation CTA**: Prominent booking section with availability checker
- **Customer Reviews**: Rotating testimonials with star ratings
- **Footer**: Contact info and social links

**Interactive Elements**:
- Typewriter hero text animation
- Infinite image carousel with Splide.js
- Animated counter for "Reservations Today"
- Hover effects on dish cards

### 2. about.html - Restaurant Story & Team
**Purpose**: Build trust and emotional connection

**Sections**:
- **Navigation Bar**: Consistent header
- **Hero Banner**: Chef Karim M'halla in kitchen
- **Our Story**: 
  - Restaurant founding and philosophy
  - Commitment to quality ingredients
  - Mediterranean culinary traditions
- **Meet the Chef**: 
  - Professional portrait and biography
  - Culinary achievements and awards
  - Personal cooking philosophy
- **Our Values**: 
  - Local sourcing commitment
  - Sustainability practices
  - Community involvement
- **Team Gallery**: Staff photos and roles
- **Awards & Recognition**: Certificates and press mentions

**Interactive Elements**:
- Animated timeline of restaurant history
- Team member cards with flip animations
- Awards counter animation
- Parallax scrolling effects

### 3. menu.html - Interactive Menu System
**Purpose**: Showcase offerings and enable easy browsing

**Sections**:
- **Navigation Bar**: Consistent header
- **Menu Header**: "Culinary Excellence" with search bar
- **Filter System**:
  - Category tabs: All, Starters, Mains, Desserts, Drinks
  - Dietary filters: Vegetarian, Vegan, Gluten-Free
  - Price range slider
- **Menu Grid**: 
  - 20+ menu items with high-quality photos
  - Each item: Name, description, price, dietary icons
  - Hover effects revealing detailed descriptions
- **Featured Dishes**: Highlighted special items
- **Wine Pairing**: Suggested wine selections
- **Daily Specials**: Rotating featured items

**Menu Items** (Sample):
- **Starters**: Mediterranean Mezze, Tunisian Brik, Seafood Ceviche
- **Mains**: Grilled Sea Bass, Lamb Tagine, Pasta alla Norma, Beef Tenderloin
- **Desserts**: Baklava, Tiramisu, Seasonal Fruit Tart
- **Drinks**: Local Wines, Craft Cocktails, Fresh Juices

**Interactive Elements**:
- Real-time search filtering
- Category animations with Anime.js
- Shopping cart functionality (local storage)
- Image zoom on dish hover
- Nutritional information modal

### 4. reservation.html - Booking System
**Purpose**: Convert visitors into customers

**Sections**:
- **Navigation Bar**: Consistent header
- **Reservation Hero**: "Book Your Culinary Journey"
- **Booking Form**:
  - Personal Details: Name, Email, Phone
  - Reservation Details: Date, Time, Party Size
  - Special Requests: Dietary restrictions, celebrations
  - Contact Preferences: Email/SMS confirmations
- **Availability Calendar**: Interactive date picker
- **Time Slots**: Visual selection of available times
- **Confirmation Section**: Booking summary and policies
- **Contact Support**: Phone number for assistance

**Interactive Elements**:
- Multi-step form with progress indicator
- Real-time availability checking
- Date picker with unavailable dates grayed out
- Time slot availability visualization
- Form validation with immediate feedback
- Success animation on submission

### 5. gallery.html - Visual Experience
**Purpose**: Showcase restaurant atmosphere and food quality

**Sections**:
- **Navigation Bar**: Consistent header
- **Gallery Hero**: "Visual Feast"
- **Category Filters**: Food, Interior, Events, Team
- **Image Grid**: 
  - Masonry layout with 20+ high-quality images
  - Categories: Dishes, Restaurant Interior, Events, Staff
  - Optimized loading with lazy loading
- **Lightbox Modal**: Full-screen image viewing
- **Image Information**: Captions and photographer credits
- **Social Sharing**: Share favorite images

**Interactive Elements**:
- Masonry grid layout with filtering
- Lightbox gallery with keyboard navigation
- Image zoom and pan functionality
- Social media sharing buttons
- Infinite scroll loading

### 6. contact.html - Contact Information
**Purpose**: Provide easy access to restaurant details

**Sections**:
- **Navigation Bar**: Consistent header
- **Contact Hero**: "Get in Touch"
- **Contact Information**:
  - Address: VJ38+MC3 Khezama zone touristique, Av. 14 Janvier, Sousse
  - Phone: +216 [Phone Number]
  - Email: [Restaurant Email]
  - Hours: Daily 8 AM - 11:30 PM
- **Interactive Map**: Embedded Google Maps
- **Contact Form**: General inquiries and feedback
- **Social Media**: Links to Instagram, Facebook
- **Directions**: Public transport and parking information
- **FAQ Section**: Common questions and answers

**Interactive Elements**:
- Embedded Google Maps with custom styling
- Interactive contact form with validation
- Click-to-call phone numbers
- Social media feed integration
- Directions calculator

## Technical Implementation

### JavaScript Functionality (main.js)
- **Navigation**: Smooth scrolling, active page highlighting
- **Form Handling**: Validation, submission, error handling
- **Image Galleries**: Lightbox, filtering, lazy loading
- **Animations**: Scroll-triggered animations, hover effects
- **Menu System**: Search, filtering, cart functionality
- **Reservation System**: Date picker, availability checking
- **Performance**: Lazy loading, image optimization

### CSS Framework
- **Tailwind CSS**: Utility-first styling
- **Custom Components**: Reusable button and card styles
- **Responsive Design**: Mobile-first approach
- **Animations**: CSS transitions and keyframe animations

### External Libraries
- **Anime.js**: Smooth animations
- **Typed.js**: Typewriter effects
- **Splide.js**: Carousels and sliders
- **ECharts.js**: Data visualization
- **p5.js**: Creative coding effects
- **Pixi.js**: Advanced visual effects

### Performance Optimizations
- **Image Optimization**: WebP format, responsive images
- **Lazy Loading**: Images load as needed
- **Code Splitting**: JavaScript loaded progressively
- **Caching**: Browser caching strategies
- **Minification**: Compressed CSS and JavaScript