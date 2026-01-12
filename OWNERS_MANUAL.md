# 🕌 SOLIHA STITCHES | Owner's Manual

Welcome to your world-class digital platform! This guide will help you manage your new website with the same grace and excellence you bring to your tailoring.

## 1. Managing the Brand Narrative
The website is built to reflect deep Islamic values. To update your inspirational quotes or motivational "Essence of Haya" sections:
- **Location**: `index.html` (look for `<section class="modesty-talk-section">`)
- **Tip**: When updating text, ensure you maintain the spiritual and elegant tone that your customers trust.

## 2. Using the Admin Dashboard
Access the admin panel at `admin.html` to manage your business operations.

### 📦 Product Management
- When adding a new product, you can now see an **Image Preview** instantly.
- **Image Tip**: Use dimensions around 800x1200px for the best "Lookbook" appearance.

### 📝 Order Tracking
- Use the **Quick Actions** in the orders table.
- Click **"Shipped"** or **"Delivered"** to update your customers instantly.

### 💌 Newsletter Campaigns
- Navigate to the "Newsletter" tab.
- Write a motivational Subject and Message.
- Click **"Send to All Subscribers"** to keep your community inspired.

## 3. SEO & Professional Sharing
Your site is optimized for professional sharing.
- When you share your URL on **WhatsApp or Social Media**, a branded card with your logo and description will appear automatically.
- To update this, modify the `<meta property="og:...">` tags in the `<head>` of your HTML files.

## 4. Internationalization (Arabic Support)
Your site now supports a dual-language toggle (EN/AR).
- **RTL Support**: When Arabic is selected, the layout automatically flips to Right-to-Left (RTL) mode.
- **Arabic Font**: We use the beautiful 'Amiri' font for a classic, calligraphic feel.

## 5. Technical Maintenance
- **GSAP Animations**: These are the "soul" of the site's movement. If you want to change speeds, look for `gsap.to` calls in `script.js`.
- **WhatsApp Templates**: The pre-filled messages can be adjusted in the `initWhatsAppLinks` function within `script.js`.

---
*Assalamu Alaikum! May your business be blessed with success and barakah.*
