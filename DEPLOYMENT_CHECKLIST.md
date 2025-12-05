# Deployment Checklist - Febrico Fragrance 🚀

**Owner:** Fahad Butt  
**Before going live, complete this checklist:**

---

## 📋 Pre-Deployment Checklist

### Security
- [ ] Change JWT_SECRET in .env to a strong random key
- [ ] Change admin password from default (admin123)
- [ ] Remove or secure all console.log statements
- [ ] Set up HTTPS for production
- [ ] Configure CORS for your domain only
- [ ] Review all API endpoints for security

### Database
- [ ] Backup database.db file
- [ ] Consider migrating to PostgreSQL for production
- [ ] Set up automated backups
- [ ] Review database indexes for performance

### Environment
- [ ] Set NODE_ENV=production
- [ ] Update .env with production values
- [ ] Set proper PORT for hosting platform
- [ ] Add production database URL (if migrating)

### Code
- [ ] Remove all TODO comments
- [ ] Remove development-only code
- [ ] Minify CSS/JavaScript (optional)
- [ ] Optimize images
- [ ] Test all features thoroughly

### Content
- [ ] Replace placeholder products with real ones
- [ ] Update product images with professional photos
- [ ] Write proper product descriptions
- [ ] Update About Us section
- [ ] Add contact information

---

## 🌐 Platform-Specific Instructions

### Heroku Deployment

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create new app
heroku create febrico-fragrance

# Add PostgreSQL (optional)
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set JWT_SECRET=your-secret-key
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# Run admin creation
heroku run npm run create-admin
```

### Railway Deployment

1. Connect GitHub repository
2. Set environment variables in Railway dashboard
3. Deploy automatically on push
4. Access live URL

### Render Deployment

1. Connect repository
2. Set build command: `npm install`
3. Set start command: `npm start`
4. Add environment variables
5. Deploy

---

## ✅ Post-Deployment Checklist

### Testing
- [ ] Test user registration
- [ ] Test user login
- [ ] Test adding products to cart
- [ ] Test checkout process
- [ ] Test admin login
- [ ] Test product management
- [ ] Test on mobile devices
- [ ] Test in different browsers

### Performance
- [ ] Check page load times
- [ ] Monitor API response times
- [ ] Verify database queries are efficient
- [ ] Enable gzip compression

### Monitoring
- [ ] Set up error tracking (Sentry)
- [ ] Enable application logs
- [ ] Monitor database size
- [ ] Track user analytics

### Business
- [ ] Configure payment gateway (Stripe)
- [ ] Set up email notifications
- [ ] Create privacy policy
- [ ] Create terms of service
- [ ] Set up customer support

---

## 🔧 Production Environment Variables

```env
# Required
NODE_ENV=production
PORT=3000
JWT_SECRET=<strong-random-key>
DATABASE_URL=<production-database-url>

# Optional
STRIPE_SECRET_KEY=<stripe-key>
STRIPE_PUBLISHABLE_KEY=<stripe-pub-key>
EMAIL_HOST=smtp.gmail.com
EMAIL_USER=<your-email>
EMAIL_PASS=<app-password>
```

---

## 📊 Success Metrics to Track

After deployment, monitor:

- ✅ User registrations per day
- ✅ Orders placed
- ✅ Revenue generated
- ✅ Cart abandonment rate
- ✅ Page load times
- ✅ API response times
- ✅ Error rates

---

## 🆘 Common Deployment Issues

### Issue: Database not connecting
**Solution:** Check DATABASE_URL and ensure database is created

### Issue: JWT errors
**Solution:** Verify JWT_SECRET is set in environment

### Issue: CORS errors
**Solution:** Update CORS settings for production domain

### Issue: Port conflicts
**Solution:** Check PORT environment variable

---

**Ready to Deploy?** Follow the checklist above! 🚀

**Owner:** Fahad Butt  
© 2025 Fahad Butt - All Rights Reserved
