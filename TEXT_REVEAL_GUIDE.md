# 🎬 Text Reveal Animation System - Emergent Labs Style

## 📋 Quick Start

### 1. Import the Hook (Already integrated in components)
```javascript
import useTextReveal from '../hooks/useTextReveal';

function MyComponent() {
  useTextReveal(); // Initialize the animation system
  
  return <div>...</div>;
}
```

### 2. Add Classes to Your Text
```html
<h1 className="reveal-text">Your Text</h1>
```

---

## 🎨 Available Classes

### Base Class
- **`.reveal-text`** - Required base class for all animated text

### Animation Triggers
- **`.reveal-on-scroll`** - Text animates when scrolled into view (85% viewport)
- Without this class, text animates immediately on page load

### Delay Classes (Staggered Animations)
- **`.reveal-delay-1`** - 0.2s delay
- **`.reveal-delay-2`** - 0.4s delay
- **`.reveal-delay-3`** - 0.6s delay
- **`.reveal-delay-4`** - 0.8s delay

### Visual Effects
- **`.reveal-heading`** - Enhanced text shadow glow (use for headings)
- **`.reveal-pulse`** - Continuous pulsing glow effect

---

## 💡 Usage Examples

### Example 1: Immediate Reveal on Page Load
```jsx
<h1 className="reveal-text reveal-heading">
  Welcome to Aura Commerce
</h1>
```
**Effect:** Fades in, slides up, scales, appears immediately when page loads

---

### Example 2: Staggered Text Animation
```jsx
<h1 className="reveal-text">First Line</h1>
<p className="reveal-text reveal-delay-1">Second Line (0.2s delay)</p>
<p className="reveal-text reveal-delay-2">Third Line (0.4s delay)</p>
<p className="reveal-text reveal-delay-3">Fourth Line (0.6s delay)</p>
```
**Effect:** Each line appears one after another with smooth timing

---

### Example 3: Scroll-Triggered Animation
```jsx
<h2 className="reveal-text reveal-on-scroll reveal-heading">
  Scroll to See Me
</h2>
<p className="reveal-text reveal-on-scroll reveal-delay-1">
  This appears when you scroll down
</p>
```
**Effect:** Only animates when element enters viewport (85% from top)

---

### Example 4: Full Featured
```jsx
<h1 className="reveal-text reveal-on-scroll reveal-delay-2 reveal-heading reveal-pulse">
  Premium Title
</h1>
```
**Effect:** Scroll trigger + delay + enhanced glow + continuous pulse

---

## 🎯 Animation Details

### What Happens?
1. **Fade In:** opacity 0% → 100%
2. **Slide Up:** translateY(30px) → translateY(0)
3. **Scale:** 0.97 → 1.0
4. **Blur Clear:** blur(5px) → blur(0px)
5. **Purple Glow:** Soft aura effect appears

### Animation Properties
- **Duration:** 1 second
- **Easing:** cubic-bezier(0.4, 0, 0.2, 1) (smooth)
- **Glow Color:** Aura Purple (#8B5CF6)
- **Scroll Trigger:** Activates at 85% viewport height

---

## 📍 Where It's Already Integrated

### ✅ About Section (Meet the Founder)
```jsx
<h2 className="reveal-text reveal-on-scroll reveal-heading">
  Meet the Founder
</h2>
<h3 className="reveal-text reveal-on-scroll reveal-delay-1">
  Meet Chandnani
</h3>
// ... more elements
```

### ✅ Services Section
```jsx
<h2 className="reveal-text reveal-on-scroll reveal-heading">
  Our Services
</h2>
<p className="reveal-text reveal-on-scroll reveal-delay-1">
  AI-powered solutions...
</p>
```

---

## 🔧 Customization

### Change Animation Speed
Edit `/app/frontend/src/hooks/useTextReveal.js`:
```javascript
duration: 1,  // Change to 0.8 or 1.5, etc.
```

### Change Delays
Edit delay values in the hook:
```javascript
const delay = element.classList.contains('reveal-delay-1') ? 0.3 : // Change 0.2 to 0.3
             element.classList.contains('reveal-delay-2') ? 0.6 : // Change 0.4 to 0.6
             ...
```

### Change Glow Color
Edit `/app/frontend/src/App.css`:
```css
.reveal-text::before {
  background: radial-gradient(
    circle,
    rgba(139, 92, 246, 0.15) 0%,  /* Change RGBA values */
    ...
  );
}
```

### Change Scroll Trigger Point
Edit hook:
```javascript
scrollTrigger: {
  trigger: element,
  start: 'top 85%',  // Change 85% to 90% or 70%
  ...
}
```

---

## 🎨 Visual Effects Explained

### Purple Glow
- Radial gradient behind text
- 20px blur
- Fades in with text
- Aura purple color (#8B5CF6)

### Text Shadow (with `.reveal-heading`)
- Two layers: 20px and 40px
- Purple color with opacity
- Creates depth effect

### Pulse Effect (with `.reveal-pulse`)
- 3-second cycle
- Glow intensity varies
- Opacity: 80% → 100% → 80%
- Blur: 20px → 25px → 20px

---

## 📱 Responsive Behavior

### Mobile
- Glow area increased to 150% width/height
- All animations still work
- Scroll triggers adjusted for mobile viewport

### Desktop
- Full animation effects
- 120% glow area
- Optimal timing

---

## 🚀 Performance

### Optimizations
✅ Uses `will-change` for GPU acceleration
✅ GSAP for smooth 60fps animations
✅ ScrollTrigger efficiently manages observers
✅ No re-renders after initial setup

### Best Practices
✅ Don't use too many delay classes (max 4)
✅ Combine with scroll trigger for off-screen content
✅ Use `.reveal-heading` sparingly (only for main titles)

---

## 🐛 Troubleshooting

### Animation Not Working?
1. Check if `useTextReveal()` is called in component
2. Verify class spelling: `.reveal-text` (not `.reveal-txt`)
3. Make sure GSAP is installed: `yarn list gsap`
4. Clear browser cache and reload

### Animation Too Fast/Slow?
- Edit `duration: 1` in `/app/frontend/src/hooks/useTextReveal.js`

### Glow Not Visible?
- Check if background is very light (glow is purple)
- Increase opacity in CSS: `rgba(139, 92, 246, 0.25)` instead of `0.15`

### Scroll Animation Not Triggering?
- Ensure element has `.reveal-on-scroll` class
- Check if ScrollTrigger is registered: `gsap.registerPlugin(ScrollTrigger)`

---

## 📚 Full Class Combinations

| Classes | Effect |
|---------|--------|
| `.reveal-text` | Basic reveal on load |
| `.reveal-text .reveal-on-scroll` | Reveal on scroll only |
| `.reveal-text .reveal-delay-1` | Load with 0.2s delay |
| `.reveal-text .reveal-on-scroll .reveal-delay-2` | Scroll + 0.4s delay |
| `.reveal-text .reveal-heading` | Load with enhanced glow |
| `.reveal-text .reveal-pulse` | Load with pulsing glow |
| `.reveal-text .reveal-on-scroll .reveal-heading .reveal-pulse` | Full featured |

---

## 🎯 Real-World Examples

### Hero Section
```jsx
<h1 className="reveal-text reveal-heading">
  We Build Digital Products
</h1>
<p className="reveal-text reveal-delay-1">
  Powered by AI and Innovation
</p>
```

### Feature List
```jsx
<h2 className="reveal-text reveal-on-scroll reveal-heading">
  Our Features
</h2>
<div className="feature">
  <h3 className="reveal-text reveal-on-scroll reveal-delay-1">Feature 1</h3>
  <p className="reveal-text reveal-on-scroll reveal-delay-2">Description</p>
</div>
```

### Testimonials
```jsx
<blockquote className="reveal-text reveal-on-scroll">
  "Amazing service!"
</blockquote>
<cite className="reveal-text reveal-on-scroll reveal-delay-1">
  - John Doe
</cite>
```

---

## 🎬 Advanced: Custom Animations

### Want Different Animation?
Create a new hook in `/app/frontend/src/hooks/`:

```javascript
export const useCustomReveal = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('.custom-reveal');
    
    elements.forEach((element) => {
      gsap.fromTo(element, 
        { /* your start values */ },
        { /* your end values */ }
      );
    });
  }, []);
};
```

---

## 📦 Files Modified

- **Hook:** `/app/frontend/src/hooks/useTextReveal.js`
- **CSS:** `/app/frontend/src/App.css` (lines 1160-1245)
- **Demo:** `/app/frontend/src/components/TextRevealDemo.jsx`
- **About:** `/app/frontend/src/components/About.jsx`
- **Services:** `/app/frontend/src/components/Services.jsx`

---

## ✅ Summary

**You now have a production-ready text reveal system!**

- ✅ Reusable classes
- ✅ Scroll triggers
- ✅ Staggered delays
- ✅ Purple glow effects
- ✅ Smooth animations
- ✅ Mobile responsive
- ✅ Performance optimized

**Just add `.reveal-text` to any element and enjoy the magic!** ✨

---

**Need Help?**
- Check examples in `TextRevealDemo.jsx`
- Review animation code in `useTextReveal.js`
- Test on your website and adjust delays/durations as needed

**Version:** 1.0  
**Last Updated:** December 2024  
**Style:** Emergent Labs Signature Animation
