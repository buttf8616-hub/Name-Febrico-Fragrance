# 🚀 How to Run Your Full-Stack E-Commerce Website

## Quick Start Guide

### Step 1: Install Node.js Dependencies

Open PowerShell/Terminal in the project folder (`c:\Users\DELL\febrico-fregnance`) and run:

```powershell
# If PowerShell gives security error, run this as Admin first:
Set-ExecutionPolicy RemoteSigned

# Then install dependencies:
npm install
```

### Step 2: Configure Environment (Optional)

Open `.env` file and customize if needed:
- `JWT_SECRET` - Change to a random secret key
- `PORT` - Default is 3000

### Step 3: Start the Server

```bash
node server.js
```

You should see:
```
✅ Connected to SQLite database
✅ Database tables initialized
✅ Products seeded into database
🚀 Server running on http://localhost:3000
```

### Step 4: Open the Website

Visit: **http://localhost:3000/index.html**

---

## 🎯 Testing the Full-Stack Features

### 1. Create an Account

1. Click **"Sign Up"** button in the header
2. Fill in your details:
   - Name
   - Email
   - Password
3. Click "Sign Up"
4. You'll be automatically logged in!

### 2. Browse Products

- Scroll down to see all 12 fragrances
- Click on any product image to see it in full size
- Check out the different categories: Men's, Women's, Unisex

### 3. Add to Cart

1. Click **"Add to Cart"** on any product
2. See the cart icon update with item count
3. Cart is automatically saved to database!

### 4. View Cart

1. Click the 🛒 icon in top-right
2. Cart sidebar opens showing your items
3. Use +/- buttons to change quantities
4. Click 🗑️ to remove items

### 5. Checkout

1. Click **"Proceed to Checkout"** in cart
2. Enter shipping address
3. Order is created and saved to database!

### 6. View Order History

1. Click **"My Orders"** button
2. See all your past orders

---

## 🔐 Features Working

| Feature | Status | Notes |
|---------|--------|-------|
| User Registration | ✅ | With password hashing |
| User Login | ✅ | JWT token authentication |
| Browse Products | ✅ | 12 products from database |
| Add to Cart | ✅ | Saved to database |
| Cart Sync | ✅ | Works across devices |
| Checkout | ✅ | Creates order in database |
| Order History | ✅ | View past orders |
| Image Lightbox | ✅ | Click to enlarge |
| Logout | ✅ | Clears session |

---

## 🧪 Testing with Multiple Users

1. Open website in one browser (Chrome)
2. Sign up as User 1
3. Add items to cart
4. Open in another browser (Edge/Firefox)
5. Sign up as User 2
6. Each user has separate cart!

---

## 📱 Testing on Mobile

1. Find your computer's IP address:
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.100)

2. On your phone, visit:
   ```
   http://YOUR-IP-ADDRESS:3000/index.html
   ```

3. Test the responsive design!

---

## 🛠️ Troubleshooting

### npm commands not working
```powershell
# Run PowerShell as Administrator
Set-ExecutionPolicy RemoteSigned
```

### Port 3000 already in use
Change PORT in `.env` file to 3001 or another number.

### Database not found
Just restart the server - it creates automatically!

### Cart not syncing
Make sure you're logged in. Guest carts use localStorage only.

---

## 📊 Database Location

SQLite database file: `database.db`

You can view it with tools like:
- [DB Browser for SQLite](https://sqlitebrowser.org/)
- VS Code SQLite extension

---

## 🎉 What's Next?

Optional enhancements you can add:
- Stripe payment integration
- Email notifications
- Admin dashboard UI
- Product search
- Reviews and ratings
- Password reset feature

---

**Enjoy your professional e-commerce platform!** 🛍️

---

## 👤 Project Owner

**Developer:** Fahad Butt  
**Platform:** Febrico Fragrance - Full-Stack E-Commerce  
**Repository:** c:\Users\DELL\febrico-fregnance

© 2025 Fahad Butt - All Rights Reserved
