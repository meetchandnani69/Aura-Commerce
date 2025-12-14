# 🎨 Website Management Guide - Aura Commerce

## 📋 Quick Links

| What You Want to Manage | Where to Access |
|-------------------------|-----------------|
| **Leads & Customers** | `http://localhost:3000/admin` |
| **Logo** | See "Logo Management" below |
| **Founder Photo** | See "Photo Management" below |
| **Content (Text)** | See "Content Management" below |
| **WhatsApp Number** | See "Contact Info" below |

---

## 🔐 1. ADMIN PANEL - MANAGE LEADS

### Access URL:
```
Local: http://localhost:3000/admin
Production: https://auracommerce.in/admin
```

### Login:
```
Username: admin
Password: aura2025
```

### What You Can Manage:
✅ View all contact form submissions  
✅ Track lead status (New → Contacted → Converted → Closed)  
✅ Add notes to each lead  
✅ Delete spam leads  
✅ Export lead data  
✅ View statistics dashboard  

**Full Guide:** See `/app/ADMIN_ACCESS.md`

---

## 🎨 2. LOGO MANAGEMENT

### Current Locations:
1. **Header Logo** (Top navigation)
2. **Footer Logo** (Bottom of page)
3. **Favicon** (Browser tab icon)
4. **Meta Tags** (Social media sharing)

### How to Change Logo:

#### Option A: Upload to Same URL
1. Go to your image host (customer-assets or any CDN)
2. Upload new logo with same filename: `aura logo-03.png`
3. Logo automatically updates everywhere!

#### Option B: Change URL in Code
1. Open `/app/frontend/src/components/Header.jsx`
2. Find this line:
```jsx
src="https://customer-assets.emergentagent.com/job_aura-agency/artifacts/76zaf5pw_aura%20logo-03.png"
```
3. Replace with your new logo URL
4. Save file

5. Open `/app/frontend/src/components/Footer.jsx`
6. Find similar line and replace

7. Open `/app/frontend/public/index.html`
8. Find `<link rel="icon"...` and update

9. Restart frontend:
```bash
sudo supervisorctl restart frontend
```

### Logo Requirements:
- **Format:** PNG with transparent background (recommended)
- **Size:** 500x500px minimum
- **Aspect Ratio:** Square or horizontal
- **File Size:** Under 500KB

---

## 📸 3. PHOTO MANAGEMENT

### Founder Photo

**Current Location:** About section ("Meet the Founder")

**How to Change:**

1. **Upload Your New Photo**
   - Use any image hosting service
   - Or upload to: `/app/frontend/public/images/`
   - Get the public URL

2. **Update Code**
   - Open `/app/frontend/src/components/About.jsx`
   - Find this line:
```jsx
src="https://customer-assets.emergentagent.com/job_aura-agency/artifacts/ymvcb0ik_IMG_5252.HEIC"
```
   - Replace with your new photo URL
   - Save file

3. **Restart**
```bash
sudo supervisorctl restart frontend
```

**Photo Requirements:**
- **Format:** JPG or PNG
- **Size:** 1000x1000px minimum
- **Aspect Ratio:** Square (1:1)
- **Quality:** High resolution
- **File Size:** Under 2MB
- **Subject:** Professional headshot, good lighting

### Other Photos

**Service Icons:** Using Lucide React icons (code-based)
**Background Images:** None currently (gradient-based design)

---

## ✏️ 4. CONTENT MANAGEMENT

### Text Content You Can Edit:

#### Hero Section
**File:** `/app/frontend/src/components/Hero.jsx`
- Main headline
- Subtitle
- Button text

#### About Section
**File:** `/app/frontend/src/components/About.jsx`
- Founder name
- Title/designation
- About text paragraphs

#### Services Section
**File:** `/app/frontend/src/components/Services.jsx`
- Service names
- Service descriptions
- Icons

#### Contact Info
**File:** `/app/frontend/src/components/Contact.jsx`
- Email address
- Phone number
- Website URL

#### Footer
**File:** `/app/frontend/src/components/Footer.jsx`
- Tagline
- Social media links
- Quick links
- Copyright text

### How to Edit Text:

1. Open the relevant file (listed above)
2. Find the text you want to change
3. Edit directly in the file
4. Save the file
5. Restart frontend:
```bash
sudo supervisorctl restart frontend
```

**Example - Change Hero Headline:**
```jsx
// Before
<h1>We Build, Automate & Scale Your Digital Presence</h1>

// After
<h1>Your New Headline Here</h1>
```

---

## 📞 5. CONTACT INFO MANAGEMENT

### WhatsApp Number

**Current Number:** +91 7202096982

**Change in 3 Files:**

1. **FloatingWhatsApp.jsx**
```jsx
const phoneNumber = '917202096982'; // Change this
```

2. **Hero.jsx**
```jsx
const phoneNumber = '917202096982'; // Change this
```

3. **CTA.jsx**
```jsx
const phoneNumber = '917202096982'; // Change this
```

### Email Address

**Current Email:** officeofaura@gmail.com

**Change in 2 Files:**

1. **Contact.jsx** - Contact form display
2. **Footer.jsx** - Footer email link

### Website Domain

**Current Domain:** auracommerce.in

**Change in:**
1. **Footer.jsx** - Website links
2. **Contact.jsx** - Contact section
3. **/app/frontend/public/index.html** - Meta tags

---

## 🎨 6. DESIGN CUSTOMIZATION

### Colors

**File:** `/app/frontend/src/App.css`

```css
:root {
  --accent-purple: #8B5CF6;    /* Main brand color */
  --accent-blue: #3B82F6;      /* Secondary color */
  --bg-primary: #000000;       /* Background */
  --text-primary: #FFFFFF;     /* Text color */
}
```

**Change these values to customize colors site-wide.**

### Fonts

**Current Font:** Inter (Google Fonts)

**To Change:**
1. Add font import in `/app/frontend/public/index.html`
2. Update font-family in `/app/frontend/src/App.css`

---

## 📁 7. FILE STRUCTURE

```
/app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx          → Logo, Navigation
│   │   │   ├── Hero.jsx            → Main banner
│   │   │   ├── About.jsx           → Founder section
│   │   │   ├── Services.jsx        → Services list
│   │   │   ├── Contact.jsx         → Contact form
│   │   │   ├── Footer.jsx          → Footer content
│   │   │   ├── FloatingWhatsApp.jsx → WhatsApp button
│   │   │   └── AdminPanel.jsx      → Lead management
│   │   ├── App.css                 → Main styles
│   │   └── App.js                  → Main app
│   └── public/
│       └── index.html              → Meta tags, favicon
└── backend/
    ├── server.py                   → Backend API
    └── routes/
        └── leads.py                → Lead management API
```

---

## 🚀 8. QUICK CHANGES GUIDE

### Change WhatsApp Number
```bash
1. Open: /app/frontend/src/components/FloatingWhatsApp.jsx
2. Find: const phoneNumber = '917202096982';
3. Change to your number (with country code, no + or spaces)
4. Save and restart: sudo supervisorctl restart frontend
```

### Change Email
```bash
1. Open: /app/frontend/src/components/Contact.jsx
2. Find: mailto:officeofaura@gmail.com
3. Replace with your email
4. Save and restart
```

### Change Logo
```bash
1. Upload new logo to image host
2. Open: /app/frontend/src/components/Header.jsx
3. Replace image src URL
4. Do same in Footer.jsx
5. Save and restart
```

### Change Founder Photo
```bash
1. Upload new photo to image host
2. Open: /app/frontend/src/components/About.jsx
3. Replace image src URL
4. Save and restart
```

### Change Colors
```bash
1. Open: /app/frontend/src/App.css
2. Find: :root { --accent-purple: #8B5CF6; ...}
3. Change hex colors
4. Save and restart
```

---

## 🔄 9. RESTART COMMANDS

**After Making Changes:**

```bash
# Restart just frontend (for UI changes)
sudo supervisorctl restart frontend

# Restart just backend (for API changes)
sudo supervisorctl restart backend

# Restart everything
sudo supervisorctl restart all

# Check if running
sudo supervisorctl status
```

---

## 📱 10. FUTURE ENHANCEMENTS

### Want a Visual Admin Panel for Content?

**Option 1: Add CMS Features**
I can build you a content management section where you can:
- Upload logo via web interface
- Upload photos via drag-and-drop
- Edit text content without code
- Preview changes before publishing

**Option 2: Use External CMS**
- Integrate with WordPress headless CMS
- Use Strapi or Contentful
- Keep code separate from content

**Option 3: Simple File Manager**
- Add file upload endpoint
- Create media library interface
- Manage all assets in one place

---

## 🆘 11. COMMON TASKS

### Task 1: Change Business Phone Number
**Files to Edit:**
1. `/app/frontend/src/components/FloatingWhatsApp.jsx` (Line ~7)
2. `/app/frontend/src/components/Hero.jsx` (Line ~30)
3. `/app/frontend/src/components/CTA.jsx` (Line ~25)
4. `/app/frontend/src/components/Contact.jsx` (Line ~65)

### Task 2: Update Social Media Links
**File:** `/app/frontend/src/components/Footer.jsx`
**Find:** `<a href="https://facebook.com/auracommerce"`
**Change to your profiles**

### Task 3: Modify Services Offered
**File:** `/app/frontend/src/components/Services.jsx`
**Edit the `services` array**

### Task 4: Change Tagline
**File:** `/app/frontend/src/components/Hero.jsx`
**Find:** "AI-powered websites, marketing & automation..."
**Replace with your tagline**

---

## 🎯 12. MANAGEMENT CHECKLIST

**Daily:**
- [ ] Check admin panel for new leads
- [ ] Respond to inquiries

**Weekly:**
- [ ] Review lead statistics
- [ ] Update lead statuses
- [ ] Clean up old/spam leads

**Monthly:**
- [ ] Update services if changed
- [ ] Refresh founder photo (if needed)
- [ ] Review and update content

**As Needed:**
- [ ] Update contact information
- [ ] Change logo/branding
- [ ] Add new services
- [ ] Modify pricing (if displayed)

---

## 📞 SUPPORT

**Need Help Managing Content?**

**Email:** officeofaura@gmail.com  
**WhatsApp:** +91 7202096982  

**Want Custom Features?**
I can add:
- Visual content editor
- Media library manager
- Drag-and-drop page builder
- Multi-language support
- Advanced analytics
- SEO tools

---

## 🎓 LEARNING RESOURCES

**Edit React Components:**
- React Documentation: https://react.dev
- File editing basics

**CSS Styling:**
- CSS Tricks: https://css-tricks.com
- Color picker: https://coolors.co

**Image Editing:**
- Remove background: https://remove.bg
- Resize images: https://tinypng.com
- Logo maker: https://canva.com

---

**Last Updated:** December 14, 2024  
**Version:** 1.0

---

## 🎉 SUMMARY

**To Manage Your Website:**

1. **Leads** → Admin Panel at `/admin`
2. **Logo** → Edit Header.jsx and Footer.jsx
3. **Photos** → Edit About.jsx
4. **Text** → Edit component files
5. **Contact Info** → Edit multiple component files
6. **Colors** → Edit App.css

**Always restart frontend after changes:**
```bash
sudo supervisorctl restart frontend
```

**That's it! You now know how to manage every aspect of your website!** 🚀
