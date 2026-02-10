# The Leaf - Loan Company Website
## Multi-Page Website Structure

This is a professional, vibrant loan company website with 5 separate pages.

## 📁 File Structure

```
your-website-folder/
│
├── index.html          # Home page (landing page)
├── features.html       # Features page
├── calculator.html     # Loan calculator page
├── about.html          # About Us page
├── contact.html        # Contact page
├── styles.css          # Shared stylesheet for all pages
├── script.js           # Shared JavaScript for all pages
└── images/             # Create this folder for your images
    ├── hero-image.jpg
    ├── team-photo.jpg
    └── (other images)
```

## 🚀 How to Use

### Step 1: Download All Files
Download all 7 files to the same folder on your computer:
- index.html
- features.html
- calculator.html
- about.html
- contact.html
- styles.css
- script.js

### Step 2: Keep Files Together
**IMPORTANT:** All files MUST be in the same folder for the website to work properly!

### Step 3: Open in Browser
Double-click `index.html` to open your website in a browser.

### Step 4: Navigate
Use the navigation menu to move between pages:
- **Home** - Main landing page
- **Features** - All features and benefits
- **Calculator** - Interactive loan calculator
- **About Us** - Company story and values
- **Contact** - Location and contact information

## 🎨 Customization Guide

### 1. Colors (styles.css)
Open `styles.css` and change the colors at the top:

```css
:root {
    --primary-color: #0EA5E9;    /* Change this */
    --accent-color: #F97316;     /* Change this */
    --trust-color: #14B8A6;      /* Change this */
}
```

### 2. Company Name
Search for "The Leaf" in ALL HTML files and replace with your company name.
Look for comments that say `<!-- PERSONALIZE: ... -->`

### 3. Contact Information
In ALL HTML files, find and update:
- Address: "KG 123 St, Kigali, Rwanda"
- Phone: "+250 788 123 456"
- Email: "info@theleaf.rw"

### 4. Images
Replace placeholder divs with actual images:

**Find this:**
```html
<div class="image-placeholder">
    <!-- Placeholder content -->
</div>
```

**Replace with:**
```html
<img src="images/your-image.jpg" alt="Description" 
     style="width: 100%; height: 100%; object-fit: cover; border-radius: 24px;">
```

### 5. Calculator Settings (calculator.html & script.js)
Adjust loan amounts and interest rates:

In `calculator.html`, find:
```html
<input type="range" id="loanAmount" 
       min="1000000" max="100000000"  <!-- Change these values -->
```

### 6. Google Maps (contact.html)
Replace the map placeholder:

1. Go to Google Maps
2. Search for your address
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace the map placeholder div in contact.html

## 📱 Features

✅ **Fully Responsive** - Works on desktop, tablet, and mobile
✅ **Interactive Calculator** - Real-time loan calculations
✅ **Modern Design** - Vibrant colors and smooth animations
✅ **Easy Navigation** - Clear menu on all pages
✅ **SEO Friendly** - Proper page titles and structure
✅ **Fast Loading** - No external dependencies
✅ **Cross-Browser** - Works on Chrome, Firefox, Safari, Edge

## 🧮 Calculator Options

The calculator currently uses **Simple Interest Formula**:
- Total Interest = Principal × Rate × Time

To switch to **Compound Interest**:
1. Open `script.js`
2. Comment out the simple interest function
3. Uncomment the compound interest function (instructions are in the file)

## 🎯 Pages Overview

### 1. Home (index.html)
- Hero section with call-to-action
- Quick features overview
- CTA section

### 2. Features (features.html)
- 9 detailed feature cards
- Comprehensive benefits explanation

### 3. Calculator (calculator.html)
- Interactive sliders for loan amount, duration, and interest rate
- Real-time calculation display
- Payment breakdown

### 4. About Us (about.html)
- Company story
- Statistics
- Mission, vision, and values

### 5. Contact (contact.html)
- Contact information
- Business hours
- Map integration
- Required documents list

## 🔧 Troubleshooting

**Problem:** Navigation menu doesn't work
**Solution:** Make sure all HTML files are in the same folder

**Problem:** Styles not showing
**Solution:** Make sure `styles.css` is in the same folder as the HTML files

**Problem:** Calculator not working
**Solution:** Make sure `script.js` is in the same folder as the HTML files

**Problem:** Can't see the website
**Solution:** Double-click `index.html` to open it in your browser

## 📝 Important Notes

1. This website is **informational only** - it does not process applications
2. All pages link to each other using the navigation menu
3. The calculator provides **estimates only**
4. Users are directed to visit your office in person
5. All files must stay in the same folder
6. Images should be placed in an `images/` subfolder

## 🌐 Going Live

To publish this website online:

1. **Get a domain name** (e.g., www.yourcompany.com)
2. **Get web hosting** (Bluehost, HostGator, etc.)
3. **Upload all files** to your hosting via FTP
4. Keep the folder structure intact

## 💡 Tips for Best Results

- Use high-quality images (at least 1920x1080 for hero images)
- Keep image file sizes under 500KB for fast loading
- Update all placeholder text with your actual information
- Test on mobile devices before going live
- Add your actual Google Maps location
- Update business hours to match your schedule

## 📞 Customization Checklist

- [ ] Change company name throughout all pages
- [ ] Update all contact information
- [ ] Replace placeholder images
- [ ] Add Google Maps embed
- [ ] Customize colors in styles.css
- [ ] Update business hours
- [ ] Adjust calculator min/max values
- [ ] Update statistics in About page
- [ ] Customize mission and values
- [ ] Test on mobile devices

---

**Created: 2026**
**Last Updated: February 2026**

For questions or issues, refer to the comments in each file marked with `<!-- PERSONALIZE: ... -->`
