# Febrico Fragrance - Full-Stack E-Commerce Platform

**Author:** Fahad Butt  
**GitHub:** [@buttf8616-hub](https://github.com/buttf8616-hub)  
**Live Demo:** [Coming Soon - Deploy to see live!]

---

## 🌸 About This Project

Febrico Fragrance is a complete, production-ready e-commerce platform for selling premium fragrances online. Built from scratch as a full-stack MERN-like application.

### ✨ Key Features

- 🛍️ **Product Catalog** - 12 premium fragrances across 3 categories
- 🛒 **Shopping Cart** - Add, update, remove items with real-time totals
- 👤 **User Authentication** - Secure login/signup with JWT tokens
- 💳 **Checkout System** - Multiple payment options (Card/PayPal/COD)
- 📦 **Order Management** - Track orders and order history
- 👨‍💼 **Admin Dashboard** - Manage products, orders, and users
- 🔍 **Search & Filter** - Find products by category, price, or name
- ❤️ **Wishlist** - Save favorite products
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Dark Theme** - Modern, premium black aesthetic

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Custom styling with CSS variables
- **Vanilla JavaScript** - No frameworks, pure JS
- **SVG Icons** - Scalable vector graphics

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **SQLite** - Lightweight database
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

### Payment
- **Stripe** - Payment processing (integration ready)
- **PayPal** - Alternative payment option
- **Cash on Delivery** - Traditional payment method

---

## 📊 Project Statistics

- **Total Files:** 40+
- **Lines of Code:** 3000+
- **API Endpoints:** 25+
- **Database Tables:** 5
- **Pages:** 5 (Store, Admin, Profile, Checkout, Demo)
- **Development Time:** Full-featured platform

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/buttf8616-hub/febrico-fragrance.git

# Navigate to project
cd febrico-fragrance

# Install dependencies
npm install

# Create admin user
npm run create-admin

# Start the server
npm start
```

### Access the Application

- **Store:** http://localhost:3000/index.html
- **Admin Panel:** http://localhost:3000/admin.html
- **API:** http://localhost:3000/api

### Default Admin Credentials
- **Email:** admin@febrico.com
- **Password:** admin123
- ⚠️ Change password after first login!

---

## 📁 Project Structure

```
febrico-fragrance/
├── routes/
│   ├── auth.js          # Authentication endpoints
│   ├── products.js      # Product CRUD
│   ├── cart.js          # Shopping cart
│   ├── orders.js        # Order processing
│   └── payments.js      # Payment integration
├── middleware/
│   └── auth.js          # JWT verification
├── images/              # Product images
├── *.html               # Frontend pages
├── *.css                # Styling
├── *.js                 # Frontend scripts
├── server.js            # Express server
├── database.js          # SQLite setup
├── package.json         # Dependencies
└── .env                 # Environment variables
```

---

## 🔑 Environment Variables

Create a `.env` file:

```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your-secret-key-here
DATABASE_PATH=./database.db

# For production Stripe
STRIPE_SECRET_KEY=your-stripe-key
STRIPE_PUBLISHABLE_KEY=your-stripe-pub-key
```

---

## 📖 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove from cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

### Payments
- `POST /api/payments/create-payment-intent`
- `POST /api/payments/confirm-payment`

---

## 🎯 Features in Detail

### User Features
- Browse products by category
- Search and filter products
- Add to cart with quantity control
- Wishlist functionality
- Secure checkout process
- Order history tracking
- Profile management
- Password change

### Admin Features
- Dashboard with statistics
- Product management (CRUD)
- Order management
- User overview
- Real-time data updates

### Security Features
- Password hashing with bcrypt
- JWT-based authentication
- Protected API routes
- SQL injection prevention
- XSS protection
- CORS configuration

---

## 🎨 Color Scheme

```css
--background-color: #0a0a0a    /* Deep black */
--card-background: #151515     /* Dark grey */
--text-color: #e0e0e0          /* Light grey */
--heading-color: #ffffff       /* White */
--primary-color: #4ecca3       /* Bright green */
--border-color: #2a2a2a        /* Dark border */
```

---

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** < 768px

---

## 🚢 Deployment

### Render (Recommended)
1. Push code to GitHub
2. Connect repository to Render
3. Add environment variables
4. Deploy!

See `DEPLOY_NOW.md` for detailed instructions.

---

## 🤝 Contributing

This is a personal project, but suggestions are welcome!

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📄 License

Free to use for personal and educational purposes.

---

## 👨‍💻 Developer

**Fahad Butt**
- 📧 Email: buttf8616@gmail.com
- 📱 Phone: +92 304 2600445
- 📍 Location: Karachi, Pakistan
- 💼 GitHub: [@buttf8616-hub](https://github.com/buttf8616-hub)

---

## 🙏 Acknowledgments

- Built with passion for e-commerce
- Inspired by modern design trends
- Created for portfolio and learning

---

## 📞 Support

For questions or support:
- Open an issue on GitHub
- Email: buttf8616@gmail.com

---

**⭐ If you like this project, please give it a star on GitHub!**

© 2025 Fahad Butt - All Rights Reserved