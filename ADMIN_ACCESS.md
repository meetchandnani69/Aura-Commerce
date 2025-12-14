# 🔐 Admin Panel Access - Aura Commerce

## 📍 Admin Panel URL

**Local Access:**
```
http://localhost:3000/admin
```

**Production Access (After Deployment):**
```
https://auracommerce.in/admin
```

---

## 🔑 Login Credentials

```
Username: admin
Password: aura2025
```

⚠️ **IMPORTANT:** Change these credentials in production!

---

## 🎯 How to Access

### Step 1: Open Admin Panel
1. Navigate to: `http://localhost:3000/admin` (or your deployed URL + `/admin`)
2. You'll see the login page

### Step 2: Login
1. Enter username: `admin`
2. Enter password: `aura2025`
3. Click "Login"

### Step 3: Manage Leads
Once logged in, you'll see:
- **Dashboard** - Overview of all leads
- **Statistics** - Total, New, Contacted, Converted
- **Lead Table** - All submitted leads with details
- **Actions** - View, Update, Delete leads

---

## 📊 Dashboard Features

### 1. Statistics Cards
- **Total Leads** - All leads ever submitted
- **New** - Leads not yet contacted
- **Contacted** - Leads you've reached out to
- **Converted** - Successful conversions

### 2. Lead Table
Displays:
- Date submitted
- Name
- Email
- Phone
- Status (New/Contacted/Converted/Closed)
- Actions (View/Delete)

### 3. Lead Management
**View Lead Details:**
- Click the eye icon (👁️) on any lead
- See full message and details
- Update status
- Add private notes

**Update Status:**
1. Open lead details
2. Change status dropdown
3. Add notes (optional)
4. Click "Save Changes"

**Delete Lead:**
- Click trash icon (🗑️)
- Confirm deletion
- Lead permanently removed

---

## 🔄 Lead Workflow

```
New Lead Submitted
    ↓
Status: "New" (Blue)
    ↓
Contact the lead
    ↓
Update Status: "Contacted" (Orange)
    ↓
Add notes about conversation
    ↓
If interested → "Converted" (Green)
If not interested → "Closed" (Gray)
```

---

## 📧 What You'll See

### Sample Lead Entry:
```
Date: Dec 14, 2024
Name: John Doe
Email: john@example.com
Phone: +1234567890
Message: "I'm interested in website development services"
Status: New
```

---

## 💡 Best Practices

### 1. Regular Check-ins
- Check admin panel daily
- Respond to new leads within 24 hours
- Update status after every interaction

### 2. Status Management
- **New** → Just came in, not contacted yet
- **Contacted** → Initial contact made
- **Converted** → Deal closed, customer acquired
- **Closed** → Lead ended (won or lost)

### 3. Use Notes
Add notes like:
- "Called on [date], interested in e-commerce package"
- "Follow-up scheduled for next week"
- "Sent proposal via email"
- "Price discussion pending"

### 4. Keep It Clean
- Delete spam leads
- Archive old closed leads
- Maintain organized records

---

## 🔒 Security - IMPORTANT!

### Change Default Password

**Option 1: Environment Variable**
1. Open `/app/backend/.env`
2. Add these lines:
```
ADMIN_USERNAME=your_new_username
ADMIN_PASSWORD=your_secure_password
```
3. Restart backend:
```bash
sudo supervisorctl restart backend
```

**Option 2: Code Change**
Edit `/app/backend/routes/leads.py`:
```python
ADMIN_USERNAME = 'your_new_username'
ADMIN_PASSWORD = 'your_secure_password'
```

### Password Requirements
Use a strong password with:
- At least 12 characters
- Mix of uppercase and lowercase
- Numbers and special characters
- Example: `Aura@2025!Commerce#`

---

## 📱 Mobile Access

The admin panel is fully responsive:
- ✅ Desktop - Full table view
- ✅ Tablet - Horizontal scroll
- ✅ Mobile - Optimized layout

Access from anywhere:
- Desktop computer
- Laptop
- Tablet
- Smartphone

---

## 🆘 Troubleshooting

### Can't Login?
**Problem:** "Invalid credentials"
**Solution:**
1. Check username: `admin` (lowercase)
2. Check password: `aura2025`
3. No spaces before/after
4. Try in incognito/private window

### Leads Not Showing?
**Problem:** Empty table
**Solution:**
1. Submit a test lead from website contact form
2. Click "Refresh" button in admin panel
3. Check backend is running:
```bash
sudo supervisorctl status backend
```

### Admin Page Won't Load?
**Problem:** Page not found
**Solution:**
1. Ensure URL is correct: `/admin` (not `/administrator`)
2. Check frontend is running:
```bash
sudo supervisorctl status frontend
```
3. Clear browser cache

---

## 📞 Quick Access Links

**Website:** https://auracommerce.in  
**Admin Panel:** https://auracommerce.in/admin  
**Contact Form:** https://auracommerce.in#contact

---

## 🎯 Daily Checklist

- [ ] Login to admin panel
- [ ] Check new leads count
- [ ] Review and respond to new leads
- [ ] Update lead statuses
- [ ] Add notes to conversations
- [ ] Follow up on contacted leads
- [ ] Archive/delete spam or closed leads

---

## 📊 API Endpoints (Advanced)

If you want to integrate with other tools:

**Get All Leads:**
```
GET /api/leads/all?username=admin&password=aura2025
```

**Submit New Lead:**
```
POST /api/leads/submit
Body: {"name": "...", "email": "...", "phone": "...", "message": "..."}
```

**Update Lead:**
```
PUT /api/leads/update/{lead_id}?username=admin&password=aura2025
Body: {"status": "contacted", "notes": "..."}
```

**Delete Lead:**
```
DELETE /api/leads/delete/{lead_id}?username=admin&password=aura2025
```

---

## 🎉 Pro Tips

1. **Bookmark the Admin URL** for quick access
2. **Set up email notifications** (optional - requires SMTP setup)
3. **Export leads regularly** (use browser tools or API)
4. **Use status colors** to quickly identify lead stages
5. **Add detailed notes** - future you will thank you!

---

## 📧 Need Help?

**Email:** officeofaura@gmail.com  
**WhatsApp:** +91 7202096982  
**Website:** www.auracommerce.in

---

**Last Updated:** December 14, 2024  
**Version:** 1.0

---

## 🚀 Quick Start Guide

```
1. Open: http://localhost:3000/admin
2. Login: admin / aura2025
3. View leads in dashboard
4. Click eye icon to see details
5. Update status as you progress
6. Add notes for tracking
7. Delete spam/closed leads
8. Repeat daily!
```

**That's it! You're now managing your leads like a pro!** 🎯
