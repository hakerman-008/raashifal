# Design Guidelines for Rashifal Website

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern astrology apps like Co-Star and The Pattern, combined with mystical/spiritual web experiences. The design balances ethereal, cosmic aesthetics with clean, modern usability. Think celestial gradients, elegant card interactions, and reverent presentation of ancient wisdom through contemporary design.

## Core Design Elements

### Typography

**Primary Font (Devanagari/Nepali)**:
- Use "Noto Sans Devanagari" or "Mukta" from Google Fonts for all Nepali text
- Sign Names: 600 weight, 2xl-4xl sizes
- Horoscope Text: 400 weight, base-lg sizes, 1.8 line-height for readability

**Secondary Font (English/UI)**:
- "Inter" or "DM Sans" for navigation, buttons, labels
- Navigation: 500 weight, sm-base sizes
- Body text: 400 weight, sm size

**Hierarchy**:
- Hero headline: 5xl-7xl, 700 weight
- Section titles: 3xl-4xl, 600 weight
- Zodiac sign names: 2xl-3xl, 600 weight
- Horoscope descriptions: lg, 400 weight, generous line-height

### Layout System

**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24
- Card gaps: gap-6 to gap-8
- Container max-width: max-w-7xl

**Grid System**:
- Zodiac selection: 2 columns (mobile), 3 columns (tablet), 4 columns (desktop)
- Single horoscope view: Centered max-w-3xl container

### Component Library

**Zodiac Selection Cards**:
- Glassmorphism effect with subtle backdrop blur
- Rounded-2xl corners
- Hover state: Lift with shadow-xl, scale-105 transform
- Each card contains: Zodiac icon (150x150), Nepali sign name, optional constellation pattern
- Staggered fade-in animation on page load

**Horoscope Display Card**:
- Large featured card (max-w-4xl) with generous padding (p-12)
- Split layout: Zodiac icon left (200x200), content right
- Gradient border or ethereal glow effect
- Date stamp at top
- Share button at bottom

**Navigation**:
- Fixed top bar with glassmorphism on scroll
- Logo/brand left, navigation center, theme toggle right
- Mobile: Hamburger menu with slide-in drawer

**Buttons**:
- Primary CTA: Rounded-full, px-8 py-3, medium font weight
- Secondary: Outlined style with border-2
- Back button: Ghost style with arrow icon

**Loading States**:
- Cosmic spinner or constellation animation
- Skeleton cards with shimmer effect during data fetch

### Visual Design

**Cosmic/Mystical Aesthetic**:
- Deep cosmic backgrounds: Gradient from deep purple (#1a0b2e) through indigo to navy
- Accent gradients: Gold (#d4af37) to rose gold, celestial blue to purple
- Starfield particle effects (subtle, not distracting)
- Constellation line patterns as decorative elements

**Glassmorphism Elements**:
- Semi-transparent cards: bg-white/10 or bg-black/20
- backdrop-blur-xl for depth
- Subtle border: border border-white/20

**Card Treatments**:
- Soft shadows for elevation
- Hover glow effects using box-shadow with accent colors
- Smooth transitions (300-500ms) on all interactive elements

### Animations

**Use Sparingly**:
- Zodiac cards: Staggered fade-in-up on initial load (100ms delays)
- Horoscope reveal: Smooth fade-in with slight scale
- Page transitions: Crossfade between selection and detail views
- Hover effects: Gentle lift and glow, no aggressive movements

**Prohibited**:
- No auto-playing carousels
- No parallax scrolling (keep it simple)
- No complex scroll-triggered animations

### Page Structure

**Homepage/Selection Page**:
1. **Hero Section** (60vh):
   - Centered headline: "आजको राशिफल" (Today's Horoscope)
   - Subtitle in English: "Discover Your Daily Cosmic Guidance"
   - Cosmic gradient background with subtle star field
   - No hero image, pure gradient with particles

2. **Zodiac Grid Section**:
   - Heading: "आफ्नो राशि छान्नुहोस्" (Select Your Sign)
   - 12 zodiac cards in responsive grid
   - Each card clickable/tappable to view horoscope

3. **Footer**:
   - Simple centered layout
   - API attribution, social links if applicable
   - Copyright notice

**Horoscope Detail Page**:
1. **Back Navigation**: Top-left with arrow
2. **Featured Horoscope Card**: 
   - Large zodiac icon (left or top on mobile)
   - Sign name in large Nepali typography
   - Date display
   - Full horoscope text with generous spacing
   - Share button (bottom-right)
3. **Related Section**: Quick links to other zodiac signs (optional horizontal scroll)

### Responsive Behavior

**Desktop (1024px+)**:
- 4-column zodiac grid
- Horoscope card: Side-by-side icon and text
- Fixed navigation

**Tablet (768-1023px)**:
- 3-column zodiac grid
- Horoscope card: Side-by-side with adjusted proportions

**Mobile (<768px)**:
- 2-column zodiac grid
- Horoscope card: Stacked layout (icon top, text below)
- Larger touch targets (min 44x44px)
- Hamburger navigation
- Increased padding for thumb zones

### Images

**Zodiac Icons**: 
- Use provided zodiac sign icons from the code URLs
- Display at 150x150 in selection grid
- Display at 200x200 in detail view
- Ensure crisp rendering at 2x resolution for retina displays

**Background**:
- No large hero image
- Use gradient backgrounds with CSS
- Optional: Subtle cosmic texture overlay (stars, nebula) at low opacity

**No Additional Images**: The zodiac icons are sufficient; rely on gradients, typography, and iconography for visual impact

### Accessibility

- Maintain 4.5:1 contrast ratio for text on cosmic backgrounds (use lighter text)
- Ensure all interactive elements have visible focus states
- Proper ARIA labels for zodiac selection
- Keyboard navigation support for all interactive elements
- Touch targets minimum 44x44px on mobile

### Theme Toggle (Optional Enhancement)

- Light mode: Soft cream background (#f8f6f3) with gold/purple accents
- Dark mode: Deep cosmic backgrounds as primary
- Smooth transition between themes (300ms)
- Persistent preference in localStorage

This design creates a mystical, elegant experience that honors the spiritual nature of rashifal while providing modern, intuitive usability across all devices.