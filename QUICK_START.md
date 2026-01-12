# 🚀 QUICK START GUIDE

## Step 1: Install Node.js
If you don't have Node.js installed:
- Download from: https://nodejs.org/
- Install the LTS version (recommended)
- Restart your terminal after installation

## Step 2: Install MongoDB
Option A - Local Installation:
- Download from: https://www.mongodb.com/try/download/community
- Install and run as a service

Option B - Use MongoDB Atlas (Cloud - FREE):
- Go to: https://www.mongodb.com/cloud/atlas
- Create free account
- Create a cluster
- Get your connection string
- Update MONGODB_URI in .env file

## Step 3: Install Project Dependencies
Open PowerShell in this folder and run:
```powershell
npm install
```

## Step 4: Seed Database with Sample Products
```powershell
npm run seed
```

You should see: "✅ Database seeded successfully!"

## Step 5: Start the Server
```powershell
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server running on port 3000
📍 http://localhost:3000
```

## Step 6: Open the Website

### Customer Website:
Open your browser and go to: http://localhost:3000/index.html

### Admin Panel:
Go to: http://localhost:3000/admin.html

## 🎉 You're Ready!

### Test the Website:
1. Browse products on the homepage
2. Click "Explore Collection" to see products
3. Try the "Order via WhatsApp" button
4. Test the contact form
5. Subscribe to newsletter

### Test the Admin Panel:
1. View dashboard with statistics
2. Click "Products" to see all products
3. Click "+ Add Product" to create a new product
4. Click "Edit" or "Delete" on any product
5. View "Orders" section
6. Check "Newsletter" subscribers

## ⚠️ Common Issues

### "MongoDB connection failed"
- Make sure MongoDB is running
- Check if the connection string in .env is correct

### "Port 3000 already in use"
- Another app is using port 3000
- Stop that app or change PORT in .env to 3001

### "npm command not found"
- Node.js not installed properly
- Restart your terminal
- Reinstall Node.js

## 📧 Email Setup (Optional)

To enable contact form emails:
1. Go to: https://myaccount.google.com/security
2. Turn on 2-Step Verification
3. Generate an App Password
4. Update .env file:
   - EMAIL_USER=olatunjisoliatmodupeoluwa@gmail.com
   - EMAIL_PASS=your-16-character-app-password

## 📱 WhatsApp Setup

Update your WhatsApp number:
1. Open index.html
2. Find line 268
3. Replace "1234567890" with your number (include country code)

Example: For Nigeria +234 123 456 7890, use: 2341234567890

## 🎯 Next Steps

1. ✅ Test everything works
2. Add more products via admin panel
3. Upload real product images
4. Update WhatsApp number
5. Set up email (optional)
6. Deploy to hosting (Vercel, Netlify, etc.)

## 💡 Tips

- Keep the server running while testing
- Use Ctrl+C to stop the server
- Admin panel connects to http://localhost:3000/api
- Check browser console (F12) for any errors

---

**Need help?** Check README.md for full documentation!
