# Febrico Fragrance - Quick Reference Card 📝

**Owner:** Fahad Butt  
**Quick access to common commands and URLs**

---

## 🚀 Essential Commands

```bash
# Start the server
npm start

# Create admin user
npm run create-admin

# Install dependencies
npm install
```

---

## 🔗 Important URLs

| Page | URL |
|------|-----|
| **Store** | http://localhost:3000/index.html |
| **Admin Panel** | http://localhost:3000/admin.html |
| **API Health** | http://localhost:3000/api/health |
| **Products API** | http://localhost:3000/api/products |

---

## 👤 Default Login

### Customer Account
Create your own via Sign Up button

### Admin Account
- **Email:** admin@febrico.com
- **Password:** admin123
- ⚠️ Change after first login!

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `server.js` | Main backend server |
| `database.js` | Database setup |
| `index.html` | Store frontend |
| `admin.html` | Admin dashboard |
| `.env` | Configuration |

---

## 🔧 Configuration

### Environment Variables (.env)
```
PORT=3000
JWT_SECRET=your-secret-key
DATABASE_PATH=./database.db
```

---

## 🛠️ Troubleshooting

### Server won't start
```bash
# Check if dependencies are installed
npm install

# Check if port is available
# Change PORT in .env if needed
```

### Database issues
```bash
# Delete and recreate database
rm database.db
npm start
# Database will be recreated automatically
```

### Admin can't login
```bash
# Recreate admin user
npm run create-admin
```

---

## 📊 Database Tables

1. **users** - User accounts
2. **products** - Product catalog (12 items)
3. **orders** - Customer orders
4. **order_items** - Items in orders
5. **cart_items** - Shopping cart

---

## 🎯 Feature Checklist

- ✅ User registration/login
- ✅ Shopping cart
- ✅ Checkout
- ✅ Order history
- ✅ Admin panel
- ✅ Product management
- ⏳ Payment gateway (coming soon)
- ⏳ Email notifications (optional)

---

## 📞 Support

Check documentation:
- README.md
- GETTING_STARTED.md
- PROJECT_OVERVIEW.md

---

**Owner:** Fahad Butt  
**Project:** Febrico Fragrance Full-Stack Platform  
© 2025 Fahad Butt
