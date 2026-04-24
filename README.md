# PRZMA Landing Page - Simplified

A beautiful landing page that collects user email and phone number for early access to PRZMA.

## 🎯 What It Does

- Beautiful animated landing page with 7 perception filters
- Collects **email** and **phone number** only
- Stores submissions in browser localStorage
- Shows success message after submission
- No login, no authentication, no complex features

## 📦 Files Included

```
przma-simplified/
├── App.jsx                 # Main app component
├── LandingPage.jsx         # Landing page with form
├── LandingPage.css         # All styles
├── global.css              # Global styles
├── main.jsx                # React entry point
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The site will open at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

Built files will be in the `dist/` folder.

## 📧 How It Works

1. **User visits landing page**
   - Sees beautiful animated filters
   - Reads about PRZMA
   - Clicks "Get Early Access"

2. **Form appears**
   - User enters email
   - User enters phone number
   - Clicks "Join Waitlist"

3. **Data is saved**
   - Stored in browser's localStorage
   - Success message shown
   - Form closes automatically

4. **Viewing submissions**
   - Open browser console (F12)
   - Type: `JSON.parse(localStorage.getItem('przma_users'))`
   - See all submissions

## 📊 Accessing Submitted Data

### In Browser Console

```javascript
// Get all submissions
JSON.parse(localStorage.getItem('przma_users'))

// Export to CSV (copy/paste result)
const users = JSON.parse(localStorage.getItem('przma_users'));
console.table(users);

// Clear all data
localStorage.removeItem('przma_users')
```

### Example Data Structure

```json
[
  {
    "email": "user@example.com",
    "phone": "+1 (555) 123-4567",
    "submittedAt": "2025-01-27T10:30:00.000Z"
  }
]
```

## 🎨 Features

### Landing Page

- ✅ 7 animated perception filters (rotating colors)
- ✅ Hero section with mandala visualization
- ✅ Filter cards with descriptions
- ✅ Experience section
- ✅ Call-to-action section
- ✅ Footer with links
- ✅ Fully responsive (mobile, tablet, desktop)

### Form Modal

- ✅ Email input (required, validated)
- ✅ Phone input (required)
- ✅ Clean, modern design
- ✅ Animated entrance/exit
- ✅ Click outside to close

### Success Screen

- ✅ Shows for 3 seconds
- ✅ Thank you message
- ✅ Automatically returns to landing

## 🎯 What's Removed

Compared to the full app, this version removes:

- ❌ User authentication (login/signup)
- ❌ Dashboard
- ❌ Mirror selection page
- ❌ Scanner UIs (Pulse, Ripple, Shimmer, Spectrum)
- ❌ Ritual Scan feature
- ❌ Zero UI experience
- ❌ File uploads
- ❌ User profiles
- ❌ React Router (single page only)

## 📱 Responsive Design

- **Desktop:** Full layout with side-by-side content
- **Tablet:** Adjusted spacing and grid
- **Mobile:** Single column, optimized touch targets

## 🎨 Color Scheme

- **Awareness:** Red (#d63030)
- **Response:** Orange (#d69045)
- **Discovery:** Yellow (#d6d645)
- **Release:** Teal (#45d6ba)
- **Gratitude:** Blue (#4590d6)
- **Insight:** Purple (#9045d6)
- **Presence:** Gray (#b0b0b0)

## 🔧 Customization

### Change Form Fields

Edit `LandingPage.jsx`:

```jsx
const [formData, setFormData] = useState({
  email: '',
  phone: '',
  // Add more fields here
});
```

### Change Success Message

Edit `App.jsx`:

```jsx
<div>Thank you for your interest!</div>
<div>We'll be in touch soon.</div>
```

### Change Colors

Edit `LandingPage.css` or modify the `scanners` array in `LandingPage.jsx`.

## 📤 Exporting Data

To get data from production:

1. Open browser console on the live site
2. Run: `JSON.parse(localStorage.getItem('przma_users'))`
3. Copy the output
4. Paste into a JSON file or spreadsheet

### Convert to CSV (Manual)

```javascript
const users = JSON.parse(localStorage.getItem('przma_users'));
const csv = users.map(u => `${u.email},${u.phone},${u.submittedAt}`).join('\n');
console.log('Email,Phone,Submitted\n' + csv);
```

## 🚀 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

### Deploy to GitHub Pages

```bash
npm run build
# Commit and push dist/ folder
```

## 📝 Notes

- **Data Storage:** Currently uses localStorage (browser only)
- **For Production:** Consider connecting to a backend/database
- **No Password:** Only email and phone collected
- **Privacy:** Add privacy policy link in footer

## 🔒 Security Considerations

- Data is stored in browser only (not secure for sensitive info)
- For production, send data to your backend API
- Add CAPTCHA to prevent spam
- Add email validation on backend
- Implement rate limiting

## 🆘 Troubleshooting

**Form not submitting?**
- Check browser console for errors
- Make sure both fields are filled
- Try a different browser

**Data not saving?**
- Check if localStorage is enabled
- Try in incognito mode
- Check browser storage limits

**Styling broken?**
- Make sure all CSS files are in the same directory
- Check file paths in imports
- Clear browser cache

## 📞 Support

For issues or questions, please contact your development team.

---

**© 2025 PRZMA. Flourish your life with positive psychology.**
