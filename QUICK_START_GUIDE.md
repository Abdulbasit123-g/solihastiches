# ⚡ QUICK START GUIDE - SOLIHA STITCHES

## 🎯 FASTEST WAY TO START (30 Seconds!)

### Step 1: Double-click this file
```
start_app.bat
```

### Step 2: Open your browser
```
http://localhost:3000
```

**Done! Your website is running!** 🎉

---

## ⚠️ If That Didn't Work...

### First Time Setup (Do this ONCE)

1. **Double-click**: `setup_mongodb.bat`
   - This sets up your database (MongoDB Atlas - cloud version)
   - Follow the on-screen instructions
   - You'll need to create a free account at MongoDB Atlas

2. **Then double-click**: `start_app.bat`

---

## 🔑 Admin Access

**URL**: http://localhost:3000/admin-login.html

**Username**: `Olatunji Soliat`  
**Password**: `Modupeoluwa`

---

## 🛠️ Common Problems & Solutions

### "MongoDB connection failed"
**Fix**: Run `setup_mongodb.bat` and follow the setup

### "Port 3000 already in use"
**Fix**: Close all command windows and try again

### "Cannot find module"
**Fix**: Run `npm install` in the project folder

---

## 📚 Need More Help?

See the detailed guide: **HOW_TO_START_WEBSITE.md**

---

## 💡 What is Mongoose?

**Short answer**: It's already set up. You don't need to do anything with it.

**Longer answer**: Mongoose is a tool that helps your website save and retrieve data from MongoDB (your database). It's like a translator between your code and the database.

**Where is it?**: 
- Installed in `package.json`
- Configured in `server/config/database.js`
- Used in all `server/models/*.js` files

**Do you need to configure it?**: **NO!** It's already working.

---

## 🔄 Daily Routine

**Starting work**:
1. Double-click `start_app.bat`
2. Wait for "Server running on port 3000"
3. Open http://localhost:3000

**Stopping work**:
1. Press `Ctrl + C` in the command window
2. Close the window

---

**That's all you need to know!** 🚀
