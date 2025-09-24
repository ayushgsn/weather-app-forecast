# React.js Template Design Guidelines

## Design Approach
**System-Based Approach**: Using Material Design principles with modern React conventions
- Clean, functional interface prioritizing developer usability
- Consistent component patterns for scalability
- Professional appearance suitable for development portfolios

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 219 78% 58% (modern blue)
- Background: 0 0% 98% (near white)
- Surface: 0 0% 100% (pure white)
- Text: 220 13% 18% (dark gray)
- Border: 220 13% 91% (light gray)

**Dark Mode:**
- Primary: 219 78% 68% (lighter blue)
- Background: 220 13% 9% (dark gray)
- Surface: 220 13% 13% (card gray)
- Text: 210 20% 98% (near white)
- Border: 220 13% 20% (border gray)

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Headings**: Font weights 600-700, sizes from text-xl to text-4xl
- **Body**: Font weight 400-500, sizes text-sm to text-base
- **Code**: JetBrains Mono for code snippets

### Layout System
**Spacing Units**: Tailwind units 2, 4, 6, 8, 12, 16
- **Containers**: max-width with responsive breakpoints
- **Cards**: p-6, rounded-lg with subtle shadows
- **Sections**: py-12 to py-16 for vertical rhythm

### Component Library

**Navigation**
- Clean header with logo/title and navigation links
- Responsive hamburger menu for mobile
- Active state indicators for current page

**Content Cards**
- Rounded corners (rounded-lg)
- Subtle shadows (shadow-sm)
- Consistent padding (p-6)
- Hover states with gentle elevation

**Forms & Inputs**
- Clean, minimal styling
- Focus states with primary color borders
- Proper spacing and alignment
- Error states in red variants

**Buttons**
- Primary: Filled with primary color
- Secondary: Outline style
- Consistent padding and hover effects

## Page Structure

### Header Component
- Logo/site title on the left
- Navigation menu on the right
- Mobile-responsive design
- Consistent across all pages

### Home Page
- Hero section with title and brief description
- Feature highlights in a grid layout
- Clean, welcoming introduction to the template

### About Page
- Information about the template
- Technology stack overview
- Simple, informative layout

## Visual Characteristics
- **Minimalist**: Clean lines, ample whitespace
- **Professional**: Suitable for development projects
- **Responsive**: Mobile-first design approach
- **Accessible**: High contrast ratios, clear typography
- **Modern**: Contemporary React development standards

## No Custom Images Required
This template focuses on typography and clean design without requiring hero images or complex graphics. All visual interest comes from thoughtful spacing, typography, and subtle UI elements.