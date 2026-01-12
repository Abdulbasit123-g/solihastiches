# 🚀 HOW TO START YOUR SOLIHA STITCHES WEBSITE

## ✅ What You Already Have Installed

- ✅ **Node.js** v24.11.1 - Working!
- ✅ **npm** 11.6.2 - Working!
- ✅ **Mongoose** - Already configured in your project
- ⚠️ **MongoDB** - You have TWO options (see below)

---

## 🎯 QUICK START (3 Simple Steps)

### **Option A: Using MongoDB Atlas (Cloud - Recommended for Beginners)**

This is the **EASIEST** option - no local installation needed!

#### Step 1: Run the Setup Script
```
Double-click: setup_mongodb.bat
```

This will:
- Install all dependencies
- Guide you through MongoDB Atlas setup
- Test your connection
- Seed your database with sample products

#### Step 2: Start Your Website
```
Double-click: start_app.bat
```

#### Step 3: Open Your Browser
```
Go to: http://localhost:3000
```

**That's it! Your website is running!** 🎉

---

### **Option B: Using Local MongoDB (Advanced)**

If you want to run MongoDB on your computer instead of the cloud:

#### Step 1: Install MongoDB Locally
1. Download MongoDB from: https://www.mongodb.com/try/download/community
2. Install it (use default settings)
3. Make sure "Install MongoDB as a Service" is checked

#### Step 2: Start MongoDB Service
- Press `Windows + R`
- Type: `services.msc`
- Find "MongoDB Server"
- Right-click → Start

#### Step 3: Install Dependencies
```
Double-click: setup_app.bat
```
(Or run: `npm install` in the project folder)

#### Step 4: Seed the Database
```
npm run seed
```

#### Step 5: Start Your Website
```
Double-click: start_app.bat
```

#### Step 6: Open Your Browser
```
Go to: http://localhost:3000
```

---

## 🔧 WHAT EACH FILE DOES

### Batch Files (Double-click to run)

| File | What It Does |
|------|--------------|
| **setup_mongodb.bat** | Sets up MongoDB Atlas (cloud database) |
| **setup_app.bat** | Installs all required packages |
| **start_app.bat** | Starts your website server |

### Important Files

| File | Purpose |
|------|---------|
| **server/server.js** | Main server file - starts everything |
| **server/config/database.js** | Connects to MongoDB |
| **.env** | Stores your database connection string |
| **package.json** | Lists all dependencies (including Mongoose) |

---

## 📋 ADMIN LOGIN

After starting your website:

1. Go to: `http://localhost:3000/admin-login.html`
2. **Username**: `Olatunji Soliat`
3. **Password**: `Modupeoluwa`

---

## ❓ TROUBLESHOOTING

### Problem: "MongoDB connection failed"

**Solution 1 (If using MongoDB Atlas):**
1. Run `setup_mongodb.bat` again
2. Make sure you copied the correct connection string
3. Check your internet connection

**Solution 2 (If using Local MongoDB):**
1. Open Services (`Windows + R` → `services.msc`)
2. Find "MongoDB Server"
3. Right-click → Start
4. Try starting your website again

---

### Problem: "Port 3000 is already in use"

**Solution:**
1. Press `Ctrl + C` in any open command windows
2. Close all command/terminal windows
3. Try starting again with `start_app.bat`

---

### Problem: "npm install failed"

**Solution:**
1. Delete the `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

---

### Problem: "Cannot find module"

**Solution:**
```
npm install
```

---

## 🎓 UNDERSTANDING MONGOOSE (Simple Explanation)

**What is Mongoose?**
- It's a tool that helps your website talk to MongoDB
- Think of it like a translator between your code and the database

**Where is it used?**
- In all your model files (`server/models/*.js`)
- In the database connection (`server/config/database.js`)

**Do you need to configure it?**
- **NO!** It's already set up and working
- You just need to make sure MongoDB is running

**What does Mongoose do in your project?**
1. Connects to MongoDB when you start the server
2. Saves products, orders, users to the database
3. Retrieves data when customers visit your website
4. Validates data (makes sure emails are valid, prices aren't negative, etc.)

---

## 📊 YOUR DATABASE SETUP

### Current Configuration

Your project is configured to use:
- **Database Name**: `soliha_stitches`
- **Connection**: Defined in `.env` file
- **Default**: Local MongoDB (`mongodb://127.0.0.1:27017/soliha_stitches`)
- **Alternative**: MongoDB Atlas (cloud)

### What's in Your Database?

After running `npm run seed`, you'll have:
- ✅ 8 sample products (abayas, hijabs, dresses, sets)
- ✅ 1 admin account
- ✅ All collections ready for customers, orders, newsletter

---

## 🔄 DAILY WORKFLOW

### Starting Your Website Each Day:

1. **Double-click**: `start_app.bat`
2. **Wait** for "Server running on port 3000"
3. **Open browser**: http://localhost:3000
4. **Start working!**

### Stopping Your Website:

1. Go to the command window
2. Press `Ctrl + C`
3. Close the window

---

## 💡 TIPS

✅ **Keep it simple**: Use MongoDB Atlas (cloud) if you're not familiar with databases
✅ **Don't change Mongoose**: It's working perfectly as-is
✅ **Use the batch files**: They handle everything automatically
✅ **Check the console**: Error messages will tell you what's wrong

---

## 🆘 STILL STUCK?

If something isn't working:

1. **Check Node.js is installed**: Open Command Prompt, type `node --version`
2. **Check MongoDB is running**: 
   - Atlas: Check your internet connection
   - Local: Check Services for "MongoDB Server"
3. **Check the error message**: It usually tells you exactly what's wrong
4. **Try restarting**: Close everything and start fresh

---

## 📞 NEED MORE HELP?

Common issues and solutions:

| Error Message | Solution |
|---------------|----------|
| "ECONNREFUSED" | MongoDB isn't running - start it |
| "Port in use" | Close other command windows |
| "Cannot find module" | Run `npm install` |
| "Invalid connection string" | Check your `.env` file |

---

**Remember**: Mongoose is just a helper tool. You don't need to understand everything about it - it's already set up and working! Just focus on running your website. 🚀
