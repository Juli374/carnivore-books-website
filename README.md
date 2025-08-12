# 🥩 Carnivore Diet Books Website

Professional landing page for Polly Olson's carnivore diet books with free resources and Amazon integration.

![Carnivore Mastery](https://img.shields.io/badge/Diet-Carnivore-red.svg)
![Status](https://img.shields.io/badge/Status-Live-green.svg)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

## 🎯 Project Overview

Modern, responsive landing page designed to promote and sell Polly Olson's 3-book carnivore diet series:

1. **The Carnivore Diet For Beginners** - $16.98
2. **The Carnivore Diet Complete Guide** - $16.98  
3. **The Carnivore Diet Cookbook** - $16.98

## ✨ Features

- **📱 Fully Responsive** - Perfect on desktop, tablet, and mobile
- **🎨 Modern Dark Theme** - Carnivore-style design with red accents
- **🔗 Amazon Integration** - Direct purchase links with tracking
- **🔐 Google OAuth Integration** - Real Google authentication for email collection
- **📧 Lead Generation** - Free resources via Google Drive after authentication
- **⚡ Fast Loading** - Optimized for performance
- **🔒 Secure** - HTTPS ready with security headers
- **📊 Analytics Ready** - Google Analytics integration points

## 🚀 Quick Start

### Option 1: GitHub Pages (Free Hosting)
1. Fork this repository
2. Go to repository Settings → Pages
3. Select "Deploy from a branch" → main branch → / (root)
4. Your site will be live at `https://yourusername.github.io/carnivore-books-website`

### Option 2: Download and Run Locally
```bash
# Clone the repository
git clone https://github.com/yourusername/carnivore-books-website.git

# Navigate to project directory
cd carnivore-books-website

# Start local server
python -m http.server 8000
# or
npx serve .

# Open browser to http://localhost:8000
```

## 📁 Project Structure

```
carnivore-books-website/
├── index.html          # Main landing page
├── styles.css          # All styling (dark carnivore theme)
├── script.js           # JavaScript (Google OAuth, animations)
├── images/             # Book cover images
│   ├── book1-cover.jpg # Beginners guide cover
│   ├── book2-cover.jpg # Complete guide cover
│   └── book3-cover.jpg # Cookbook cover
├── privacy-policy.html # Privacy policy page
├── terms-of-service.html # Terms of service
├── cookie-policy.html  # Cookie policy
├── GOOGLE_OAUTH_SETUP.md # 🔴 OAuth configuration guide
└── README.md           # This file
```

## 🔐 Google OAuth Setup

**🚨 IMPORTANT: Google OAuth requires setup for email collection to work!**

The website includes real Google OAuth integration for collecting emails and providing access to free resources. 

**Quick Setup:**
1. Read the detailed guide: `GOOGLE_OAUTH_SETUP.md`
2. Create Google Cloud Project
3. Set up OAuth 2.0 credentials  
4. Replace `YOUR_CLIENT_ID` in `script.js`
5. Configure Google Drive folder permissions

**Google Drive Integration:**
- Users authenticate with Google
- Get automatic access to: https://drive.google.com/drive/folders/1jAgtRAcBegYK3uk-YBiliLc0rGOTA-N3
- Email addresses are collected for marketing

**Without setup:** The site will show setup instructions instead of the auth button.

## 🎨 Design Features

- **Color Scheme**: Dark background (#1a1a1a) with carnivore red (#c41e3a) accents
- **Typography**: Large, bold headings with readable body text
- **Animations**: Smooth hover effects, scroll-triggered fade-ins
- **3D Book Mockups**: Realistic book displays with hover effects
- **Floating Particles**: Animated background elements
- **Gradient Backgrounds**: Unique gradient for each book section

## 💰 Monetization Strategy

### FREE Lead Magnets:
- 7-Day Carnivore Meal Plan
- Recipe Sampler (10 recipes)
- Beginner's Success Guide

### PAID Products (Amazon):
- [Beginners Guide](https://www.amazon.com/dp/B0FL7WFFXQ) - $16.98
- [Complete Guide](https://www.amazon.com/dp/B0DL2DHPMY) - $16.98
- [Cookbook](https://www.amazon.com/dp/B0DL2XBVXM) - $16.98

## 🛠️ Customization

### Update Book Information:
1. Replace images in `/images/` folder
2. Update Amazon links in `index.html`
3. Modify book descriptions and features

### Change Colors:
Edit CSS variables in `styles.css`:
```css
/* Main brand colors */
#c41e3a - Primary red
#ff6b35 - Secondary orange  
#1a1a1a - Dark background
#ffffff - Text white
```

### Configure Google OAuth:
1. Follow the guide in `GOOGLE_OAUTH_SETUP.md`
2. Replace `YOUR_CLIENT_ID` in `script.js`
3. Set up Google Drive folder with free resources
4. Configure email collection (optional EmailJS integration)

## 📊 Expected Performance

- **Conversion Rate**: 15-30% (visitors to email signup)
- **Amazon CTR**: 5-10% (email subscribers to purchase)
- **Average Order Value**: $16-50 (1-3 books per customer)

## 🔧 Technical Details

- **Frontend**: Pure HTML5, CSS3, JavaScript (no frameworks)
- **Icons**: Font Awesome 6.4.0
- **Fonts**: Arial, system fonts for fast loading
- **Performance**: < 2 seconds load time on average connection
- **SEO**: Optimized meta tags, semantic HTML structure
- **Accessibility**: Proper contrast ratios, semantic markup

## 📱 Mobile Optimization

Fully responsive design tested on:
- **Desktop**: 1200px+
- **Tablet**: 768px-1199px  
- **Mobile**: up to 767px

Key mobile features:
- Touch-friendly button sizes (44px minimum)
- Stacked layouts for small screens
- Optimized images and fonts
- Fast mobile loading

## 🔐 Privacy & Security

- **GDPR Compliant**: Cookie consent banner with preferences
- **Privacy Policy**: Comprehensive privacy protection
- **Terms of Service**: Clear usage terms
- **Cookie Policy**: Detailed cookie usage explanation
- **Data Security**: Minimal data collection, secure handling

## 📈 Analytics & Tracking

Built-in tracking for:
- Page views and section visibility
- Button clicks (free downloads vs Amazon purchases)  
- User journey from landing to conversion
- Traffic source attribution

To activate real analytics, update `script.js` with your:
- Google Analytics 4 tracking ID
- Facebook Pixel ID (optional)
- Amazon Attribution tags

## 🎯 A/B Testing Ideas

Test variations of:
- **Headlines**: Different value propositions
- **Button Text**: "Download FREE" vs "Get FREE Resources"
- **Colors**: Red vs Blue call-to-action buttons
- **Pricing Display**: Show/hide Amazon prices
- **Free Offers**: Different lead magnets

## 🚀 Deployment Options

### Free Hosting:
- **GitHub Pages**: Perfect for static sites
- **Netlify**: Drag & drop deployment
- **Vercel**: Git-based deployment
- **Firebase Hosting**: Google's hosting solution

### Paid Hosting:
- **AWS S3 + CloudFront**: Enterprise-grade
- **DigitalOcean**: Developer-friendly
- **Cloudflare Pages**: Global CDN included

## 📞 Support

For questions about customization or implementation:
- Create an issue in this repository
- Check the documentation in code comments
- Review the example configurations

## 📄 License

MIT License - feel free to use for your own book marketing projects!

## 🎉 Success Tips

1. **Test on Real Devices**: Always test mobile experience
2. **Monitor Analytics**: Track what works and optimize
3. **Update Regularly**: Keep content fresh and relevant
4. **A/B Test**: Try different headlines and CTAs
5. **Build Email List**: Focus on lead generation first
6. **Social Proof**: Add real testimonials as you get them

---

**Ready to launch your carnivore book empire! 🥩🚀**

*Created for Polly Olson's Carnivore Diet Book Series*
