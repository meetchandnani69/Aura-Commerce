# Aura Commerce - Admin Panel Guide

## 🔐 Admin Panel Access

**URL:** `http://localhost:3000/admin` (or your deployed URL + `/admin`)

**Default Credentials:**
- **Username:** `admin`
- **Password:** `aura2025`

**⚠️ IMPORTANT:** Change these credentials in production!

---

## 🎯 Features

### 1. Lead Management Dashboard
- View all submitted leads in a clean table
- Real-time statistics (Total, New, Contacted, Converted)
- Sort and filter capabilities

### 2. Lead Details
- Click the eye icon to view full lead details
- See message content, contact info, and timestamps
- Update lead status: New → Contacted → Converted → Closed
- Add private notes for each lead

### 3. Lead Actions
- **View**: See complete lead information
- **Update**: Change status and add notes
- **Delete**: Remove lead from database
- **Refresh**: Reload latest data

---

## 📊 Lead Statuses

| Status | Meaning | Color |
|--------|---------|-------|
| **New** | Just submitted, not yet contacted | Blue |
| **Contacted** | Initial contact made | Orange |
| **Converted** | Successfully converted to customer | Green |
| **Closed** | Lead closed (won or lost) | Gray |

---

## 🔧 Environment Variables

To change admin credentials, set these in `/app/backend/.env`:

```bash
ADMIN_USERNAME=your_username
ADMIN_PASSWORD=your_secure_password
```

Then restart the backend:
```bash
sudo supervisorctl restart backend
```

---

## 📡 API Endpoints

### Public Endpoints

**Submit Lead**
```bash
POST /api/leads/submit
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "message": "I'm interested in your services"
}
```

### Admin Endpoints (Require Authentication)

All admin endpoints require `username` and `password` as query parameters.

**Get All Leads**
```bash
GET /api/leads/all?username=admin&password=aura2025
```

**Get Statistics**
```bash
GET /api/leads/stats?username=admin&password=aura2025
```

**Update Lead**
```bash
PUT /api/leads/update/{lead_id}?username=admin&password=aura2025
Content-Type: application/json

{
  "status": "contacted",
  "notes": "Called customer, very interested"
}
```

**Delete Lead**
```bash
DELETE /api/leads/delete/{lead_id}?username=admin&password=aura2025
```

---

## 🧪 Testing the System

### 1. Submit a Test Lead
1. Go to the contact form on homepage
2. Fill in all fields
3. Click "Send Message"
4. You should see success message

### 2. View in Admin Panel
1. Navigate to `/admin`
2. Login with credentials
3. See your test lead in the table
4. Click eye icon to view details

### 3. Update Lead Status
1. In the lead details modal
2. Change status dropdown
3. Add notes
4. Click "Save Changes"

---

## 📱 Mobile Responsiveness

The admin panel is fully responsive:
- **Desktop:** Full table view with all columns
- **Tablet:** Horizontal scroll for table
- **Mobile:** 2-column stats grid, scrollable table

---

## 🔒 Security Best Practices

### For Production:

1. **Change Default Credentials**
   ```bash
   ADMIN_USERNAME=your_unique_username
   ADMIN_PASSWORD=StrongP@ssw0rd123!
   ```

2. **Use HTTPS**
   - Always use SSL/TLS in production
   - Never send credentials over HTTP

3. **Implement JWT Tokens**
   - Current system uses basic auth
   - For production, implement proper JWT authentication

4. **Add Rate Limiting**
   - Limit login attempts
   - Add CAPTCHA for public forms

5. **Database Backups**
   - Regular MongoDB backups
   - Store leads securely

---

## 📧 Email Notifications (Optional Enhancement)

To get email notifications for new leads, add this to your backend:

```python
import smtplib
from email.mime.text import MIMEText

async def send_lead_notification(lead: ContactLead):
    msg = MIMEText(f"New lead: {lead.name} ({lead.email})")
    msg['Subject'] = 'New Lead Submitted'
    msg['From'] = 'noreply@auracommerce.com'
    msg['To'] = 'officeofaura@gmail.com'
    
    # Configure your SMTP settings
    server = smtplib.SMTP('smtp.gmail.com', 587)
    server.starttls()
    server.login('your_email', 'your_password')
    server.send_message(msg)
    server.quit()
```

---

## 🆘 Troubleshooting

### Can't Login to Admin Panel
- Check credentials in `.env` file
- Verify backend is running: `sudo supervisorctl status backend`
- Check backend logs: `tail -f /var/log/supervisor/backend.err.log`

### Leads Not Showing
- Check MongoDB connection
- Verify API endpoint: `curl http://localhost:8001/api/leads/all?username=admin&password=aura2025`

### Form Not Submitting
- Check browser console for errors
- Verify backend URL in frontend `.env`
- Check CORS settings in `server.py`

---

## 📞 Support

For issues or questions:
- **Email:** officeofaura@gmail.com
- **WhatsApp:** +91 7202096982

---

## 🎉 Quick Start Checklist

- [ ] Access admin panel at `/admin`
- [ ] Login with default credentials
- [ ] Submit a test lead from homepage
- [ ] View lead in admin dashboard
- [ ] Update lead status
- [ ] Add notes to lead
- [ ] Change admin password in production
- [ ] Set up email notifications (optional)
- [ ] Configure database backups

---

**Last Updated:** December 2025
**Version:** 1.0.0
