# Supermercado La Alianza - Admin Panel Guide

## Getting Started

### First Time Setup

1. **Create an Admin Account**
   - You need to sign up through Supabase
   - Go to your Supabase dashboard
   - Navigate to Authentication > Users
   - Click "Add user" and create an admin account with email/password

2. **Access the Admin Panel**
   - Visit `/login` on your website
   - Enter your admin email and password
   - You'll be redirected to the admin dashboard

## Admin Panel Features

### Dashboard (`/admin`)
- View overall statistics
  - Total products
  - Total categories
  - Newsletter subscribers
  - Best sellers count
- Quick access to all management sections

### Products Management (`/admin/products`)
Manage your entire product catalog:

**Adding Products:**
1. Click "Add Product" button
2. Fill in product details:
   - Product Name
   - Slug (URL-friendly name, e.g., "valentina-hot-sauce")
   - Description
   - Price
   - Compare at Price (optional, for showing discounts)
   - Stock Quantity
   - Category
   - Image URL (use Pexels or other image sources)
   - Rating (0-5)
   - Review Count
3. Choose product visibility:
   - ✓ Mark as Best Seller - Shows in "Best Sellers" section
   - ✓ Mark as New Arrival - Shows in "New Arrivals" section
4. Click "Create Product"

**Editing Products:**
- Click the blue edit icon next to any product
- Update any field
- Click "Update Product"

**Deleting Products:**
- Click the red trash icon
- Confirm deletion

**Product Sections:**
Products automatically appear in different sections based on their settings:
- **Best Sellers Section**: Enable "Mark as Best Seller"
- **New Arrivals Section**: Enable "Mark as New Arrival"
- **Categories Section**: Assigned via Category dropdown

### Categories Management (`/admin/categories`)
Organize your products into categories:

**Adding Categories:**
1. Click "Add Category" button
2. Fill in details:
   - Category Name
   - Slug (URL-friendly, e.g., "salsas-sauces")
   - Description
   - Image URL
   - Display Order (determines sort order, lower numbers first)
   - ✓ Feature on homepage (shows in featured categories grid)
3. Click "Create Category"

**Managing Categories:**
- Edit with the blue icon
- Delete with the red icon
- Featured categories appear on the homepage
- Display order controls the position

### Newsletter Subscribers (`/admin/subscribers`)
Manage your mailing list:

**Features:**
- View all subscribers with signup dates
- Delete subscribers
- Export to CSV (for email campaigns)

**Exporting Subscribers:**
1. Click "Export CSV" button
2. File downloads with all subscriber emails and dates
3. Use with your email marketing tool (MailChimp, SendGrid, etc.)

## Tips for Managing Content

### Product Images
Use stock photos from Pexels:
1. Go to https://pexels.com
2. Search for your product (e.g., "tacos", "salsa", "chips")
3. Right-click on image > Copy image address
4. Paste URL in "Image URL" field
5. Use URLs like: `https://images.pexels.com/photos/[ID]/[filename].jpeg?auto=compress&cs=tinysrgb&w=800`

### Creating Slugs
Slugs should be:
- Lowercase
- Use hyphens instead of spaces
- No special characters
- Examples:
  - "Valentina Hot Sauce" → "valentina-hot-sauce"
  - "Corn Tortillas 30ct" → "corn-tortillas-30ct"
  - "Takis Fuego" → "takis-fuego"

### Organizing Sections

**Homepage Sections:**
1. **Hero Carousel**: Hardcoded slides (edit in HeroCarousel.tsx)
2. **Categories**: Shows categories where "Featured" is checked
3. **Best Sellers**: Shows products with "Best Seller" enabled
4. **New Arrivals**: Shows products with "New Arrival" enabled
5. **Newsletter**: Fixed section
6. **Footer**: Fixed section

To control what appears where:
- Want product in Best Sellers? ✓ Mark as Best Seller
- Want product in New Arrivals? ✓ Mark as New Arrival
- Want category on homepage? ✓ Feature on homepage
- Both flags can be enabled simultaneously

### Pricing Tips
- **Regular Price**: Set in "Price" field
- **Show Discount**: Add higher price in "Compare at Price" field
- Discount percentage is calculated automatically
- Example: Price $4.99, Compare at Price $7.99 → Shows "37% off"

### Stock Management
- Stock > 10: Shows as "In Stock" (green)
- Stock 1-10: Shows "Low Stock" badge (amber)
- Stock 0: Shows "Out of Stock" (prevents purchases)

## Security Notes

⚠️ **Important**: The current setup allows any authenticated user to manage content. For production:

1. Consider adding role-based access control
2. Add admin role check in database policies
3. Implement additional security measures
4. Use environment variables for sensitive data

## Common Tasks

### Adding a New Product Section
1. Go to Products Management
2. Click "Add Product"
3. Enable "Mark as Best Seller" OR "Mark as New Arrival"
4. Product will automatically appear in that section

### Reordering Categories
1. Go to Categories Management
2. Edit each category
3. Change "Display Order" number
4. Lower numbers appear first

### Removing a Product from Best Sellers
1. Go to Products Management
2. Click edit on the product
3. Uncheck "Mark as Best Seller"
4. Click "Update Product"

## Support

For technical issues or questions:
- Check Supabase dashboard for database issues
- Review browser console for errors
- Ensure all required fields are filled when creating content
