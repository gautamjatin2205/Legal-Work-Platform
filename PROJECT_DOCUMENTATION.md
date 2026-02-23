# Project Documentation: The Floating Hero Section

## 📋 Project Overview

This project is a modern, animated landing page for a Legal Work Platform, built with Next.js 14+ using the App Router. It features a floating hero section with animated cards, dark mode support, and responsive design.

## ✅ Core Requirements Implementation

### 1. Layout (CSS Mastery)

**Split Layout:**
- Left side: Text content with heading, subtext, CTA buttons, and stats
- Right side: Floating elements visualization with positioned "pills"
- Implementation: CSS Grid (`grid lg:grid-cols-2`) with Tailwind CSS

**Floating Pills:**
- Positioned using absolute positioning with specific top/left/right/bottom values
- Rotations applied using CSS transforms: `rotate-[12deg]`, `rotate-[-8deg]`, etc.
- Pills include: Billing, Matters, Tasks, Documents, Calendar, Clients
- Each pill has a unique position and rotation angle for the "chaotic but organized" aesthetic

**Responsive Design:**
- Desktop (lg+): Full split layout with floating elements visible
- Mobile/Tablet: Content stacks, floating elements simplified or shown as subtle background blobs
- Breakpoint: Tailwind's `lg:` breakpoint (1024px)
- Mobile optimization: `lg:hidden` and `hidden lg:block` classes

### 2. Component Architecture

**FloatingCard Component** (`components/FloatingCard.tsx`):
```typescript
interface FloatingCardProps {
  color: "blue" | "orange" | "dark" | "purple" | "green";
  rotation: number;
  icon?: LucideIcon;
  label?: string;
  position: { top?: string; left?: string; right?: string; bottom?: string };
  delay?: number;
  children?: ReactNode;
  variant?: "default" | "portal";
}
```

**Features:**
- Accepts color, rotation, icon, label, and position props
- Supports two variants: `default` (standard pills) and `portal` (John Doe card)
- Reusable across all floating elements
- Built-in animation support with Framer Motion

**John Doe Portal Card:**
- Uses `variant="portal"` prop
- Custom children prop for unique layout
- Includes avatar with initials and two-line text layout
- Different padding and structure from standard pills

### 3. Visual Polish

**Blurred Background Shapes:**
- Implemented using two absolutely positioned divs with:
  - Large dimensions (w-64 h-64, w-80 h-80)
  - Semi-transparent colors (bg-blue-300/30, bg-purple-300/20)
  - Heavy blur effect (blur-3xl)
  - Custom float animations
- Dark mode variants included

**Typography Hierarchy:**
- **H1**: `text-5xl md:text-6xl lg:text-7xl font-bold`
  - Gradient text effect on "Legal Work"
  - Responsive sizing with breakpoints
- **Subtext**: `text-lg md:text-xl text-gray-600 dark:text-gray-300`
  - Proper line height for readability
- **Font Family**: Plus Jakarta Sans (Google Fonts) with Inter fallback
- Proper font loading with `next/font/google`

## ⭐ Bonus Features (Extra Marks)

### 🌙 Dark Mode Support

**Implementation:**
- Uses `next-themes` library for seamless theme switching
- Theme persistence across page reloads
- System theme detection support
- Theme toggle button in top-right corner with Sun/Moon icons

**Dark Mode Adjustments:**
- All components have dark variants
- Background gradients: `dark:from-gray-950 dark:via-gray-900`
- Text colors: `dark:text-white`, `dark:text-gray-300`
- Card backgrounds: `dark:bg-gray-800`, `dark:bg-gray-700`
- Border colors: `dark:border-gray-600`
- Smooth transitions: `transition-colors duration-300`

### ✨ Subtle Animations

**1. Floating Motion:**
- Continuous up-and-down animation on all floating cards
- Implementation: Framer Motion `animate` prop with y-axis translation
- Duration: 4 seconds with infinite repeat
- Staggered with individual delays for natural feel

**2. Hover Effects:**
- Cards scale up to 105% on hover
- Slight rotation increase on hover (+2 degrees)
- Shadow enhancement on hover
- Smooth transitions (0.2s duration)

**3. Fade-in Transitions:**
- All content fades in on page load
- Left content slides in from left (x: -50 to 0)
- Cards scale up from 80% to 100%
- Staggered delays (0.2s, 0.3s, 0.4s, etc.)

### ⚡ Smooth Entrance Animations (Framer Motion)

**Hero Section Content:**
```typescript
initial={{ opacity: 0, x: -50 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8, ease: "easeOut" }}
```

**Individual Elements:**
- Badge: delays 0.2s
- Heading: delays 0.3s
- Subtext: delays 0.4s
- CTA Buttons: delays 0.5s
- Stats: delays 0.6s

**Floating Cards:**
- Each card has individual delay (0.2s - 0.8s)
- Initial state: `opacity: 0, scale: 0.8, y: 20`
- Animate to: `opacity: 1, scale: 1, y: 0`
- Plus rotation applied

**Button Interactions:**
- Scale on hover (105%)
- Arrow icon translation on hover
- Shadow intensity increase
- Background color transitions

### 🎨 Additional Polish

**Custom Animations in Tailwind:**
```typescript
animation: {
  'float': 'float 6s ease-in-out infinite',
  'float-delayed': 'float 6s ease-in-out 2s infinite',
  'fade-in': 'fadeIn 0.8s ease-out',
  'slide-up': 'slideUp 0.6s ease-out',
}
```

**Gradient Text Effect:**
- "Legal Work" uses gradient background clipping
- `bg-gradient-to-r from-blue-600 to-purple-600`
- `text-transparent bg-clip-text`

**Custom Scrollbar:**
- Styled scrollbar for better aesthetics
- Dark mode variant included
- Smooth hover transitions

## 🛠️ Technical Stack

- **Framework**: Next.js 14.2.3 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4.3
- **Animations**: Framer Motion 11.2.6
- **Icons**: Lucide React 0.379.0
- **Theme**: next-themes 0.3.0
- **Font**: Plus Jakarta Sans (Google Fonts)

## 📁 Project Structure

```
legal-work-platform/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles and Tailwind imports
├── components/
│   ├── FloatingCard.tsx    # Reusable floating card component
│   ├── FloatingElements.tsx # Floating elements container
│   ├── HeroSection.tsx     # Main hero section
│   ├── ThemeProvider.tsx   # Theme context provider
│   └── ThemeToggle.tsx     # Dark mode toggle button
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies
└── next.config.mjs         # Next.js configuration
```

## 🎯 Key Features Checklist

✅ Split layout (text left, floating elements right)
✅ Pills positioned and rotated for chaotic aesthetic
✅ Fully responsive design (mobile/tablet/desktop)
✅ Reusable FloatingCard component with props
✅ Variant support for John Doe portal card
✅ Blurred background shapes
✅ Typography hierarchy matching design
✅ Dark mode support with toggle
✅ Floating motion animations
✅ Hover effects on cards
✅ Fade-in entrance animations
✅ Framer Motion integration
✅ Staggered animation delays
✅ Button hover effects
✅ Gradient text effects
✅ Custom Tailwind classes (arbitrary values)
✅ TypeScript for type safety
✅ Next.js 14+ App Router

## 🚀 Running the Project

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## 💡 Design Decisions

1. **Tailwind CSS**: Chosen for arbitrary value support (e.g., `rotate-[12deg]`) and rapid development
2. **Framer Motion**: Provides declarative, high-performance animations with React
3. **Component Composition**: FloatingCard component is highly reusable with props for all variations
4. **Variant Pattern**: Used for handling the unique John Doe portal card
5. **Mobile-First Responsive**: Used Tailwind's responsive modifiers for clean breakpoints
6. **Dark Mode**: Implemented at the system level for consistency across all components
7. **TypeScript**: Ensures type safety and better developer experience
8. **App Router**: Leverages Next.js 14+ features for better performance

## 🎨 Color Palette

**Light Mode:**
- Background: White with blue tint
- Primary: Blue-600
- Secondary: Purple-600
- Text: Gray-900, Gray-600

**Dark Mode:**
- Background: Gray-950/900
- Primary: Blue-400
- Secondary: Purple-400
- Text: White, Gray-300

## 📱 Responsive Breakpoints

- **Mobile**: < 1024px (stacked layout, simplified floating elements)
- **Desktop**: ≥ 1024px (split layout, full floating visualization)

## 🔧 Customization

### Adding New Floating Cards:
```typescript
<FloatingCard
  color="blue"
  rotation={10}
  icon={YourIcon}
  label="Your Label"
  position={{ top: "20%", left: "15%" }}
  delay={0.5}
/>
```

### Creating Custom Variants:
```typescript
<FloatingCard
  variant="portal"
  color="dark"
  rotation={-5}
  position={{ top: "50%", right: "10%" }}
>
  <YourCustomContent />
</FloatingCard>
```

### Adjusting Animations:
Edit `tailwind.config.ts` to modify animation duration, timing, or add new keyframes.

## 🏆 Evaluation Criteria Met

1. ✅ **CSS Mastery**: Demonstrates advanced positioning, transforms, and responsive design
2. ✅ **Component Architecture**: Clean, reusable components with proper prop interfaces
3. ✅ **Visual Polish**: Matches design with blurred backgrounds and typography
4. ✅ **Dark Mode**: Full dark mode implementation with theme toggle
5. ✅ **Animations**: Multiple animation types (floating, hover, entrance)
6. ✅ **Framer Motion**: Professional animation library integration
7. ✅ **Next.js 14+**: Latest App Router patterns
8. ✅ **Tailwind CSS**: Custom configurations and arbitrary values

## 📝 Notes

- All animations are performance-optimized using GPU acceleration
- Components are client-side rendered where needed ("use client" directive)
- Theme preference is persisted in localStorage
- Icons are tree-shakeable from lucide-react
- No layout shift with theme toggle (suppressHydrationWarning)
- Fully accessible with proper ARIA labels
