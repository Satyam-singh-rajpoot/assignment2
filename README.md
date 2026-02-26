# Admin Dashboard - Next.js with MUI & Zustand

A comprehensive, responsive admin dashboard application built with **Next.js 14 (App Router)**, **Material-UI**, **Zustand**, and the **DummyJSON API**. This project demonstrates modern frontend development practices including state management, API integration, pagination, search, filtering, and performance optimization.

## 🌟 Features

### ✅ Authentication
- Login page with DummyJSON API integration
- Token-based authentication with Zustand state management
- Protected dashboard routes (redirects unauthenticated users to login)
- Demo credentials provided for easy testing
- Session persistence using localStorage

### 👥 Users Management
- **Users List Page**: Responsive table view with sorting and pagination
- Search functionality to find users by name/email
- Pagination with limit and skip parameters
- **Single User View**: Complete user details including:
  - Personal information (email, phone, username, gender, age)
  - Work information (company, department)
  - Address details (address, city, state, country)
- Back-to-list navigation

### 📦 Products Catalog
- **Products List Page**: Responsive grid layout with product cards
- Search functionality across all products
- **Category Filter**: Filter products by category with dropdown
- Pagination with cursor-based navigation
- Product preview cards showing:
  - Product image thumbnail
  - Title and category
  - Price with discount percentage
  - Rating (0-5 stars)
- **Single Product View**: Comprehensive product details including:
  - Image carousel with thumbnail selection
  - Full product specifications
  - Pricing and discount information
  - Stock status
  - Product reviews (first 3 displayed)
  - Brand, SKU, weight, warranty, and shipping information

## 🛠 Tech Stack

- **Frontend Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **UI Library**: [Material-UI (MUI)](https://mui.com/) - Custom MUI components
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) - Lightweight state management
- **Language**: TypeScript
- **API**: [DummyJSON Public API](https://dummyjson.com/)
- **Styling**: MUI theming + CSS modules

## 📊 State Management with Zustand

### Why Zustand?

Instead of Redux or Context API, we chose **Zustand** for several reasons:

1. **Simplicity**: No boilerplate like Redux action creators or reducers
2. **Small Bundle Size**: ~2KB gzipped, perfect for production apps
3. **Excellent Async Support**: Built-in support for async operations without middleware
4. **Better Developer Experience**: Direct state manipulation, less mental overhead
5. **Scalability**: Works great for small to medium-sized apps
6. **Direct API Integration**: Zustand stores can directly handle API calls

### Store Architecture

```
src/store/
├── authStore.ts        # Authentication state (token, user info)
├── usersStore.ts       # Users data, pagination, search
└── productsStore.ts    # Products data, categorization, filtering
```

**Key Features**:
- Async actions for API calls (`login`, `fetchUsers`, `fetchProducts`, etc.)
- Client-side caching with 5-minute TTL to reduce API calls
- Error handling and loading states
- localStorage integration for session persistence

## ⚡ Performance Optimizations

### Implemented Optimizations:

1. **React.memo**: Used on list items and product cards to prevent unnecessary re-renders
2. **useCallback**: Search and pagination handlers memoized to maintain referential equality
3. **useMemo**: Expensive calculations (pagination, user details) memoized
4. **API-Side Pagination**: Using `limit` and `skip` parameters instead of loading all data
5. **Client-Side Caching**: Results cached for 5 minutes to avoid repeat API calls
6. **Image Optimization**: MUI `CardMedia` for optimized image loading
7. **Code Splitting**: Next.js automatic route-based code splitting

### How Caching Works:

Stores maintain a `cache` Map that stores:
```typescript
cache.set(cacheKey, { data: paginatedData, timestamp: Date.now() })
```

Before making API calls, we check:
- Is the key in cache?
- Is the cached data less than 5 minutes old?

If both are true, serve from cache; otherwise, fetch fresh data.

## 📂 Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout (theme provider)
│   ├── page.tsx                  # Home page (redirects based on auth)
│   ├── globals.css               # Global styles
│   ├── auth/
│   │   ├── layout.tsx
│   │   └── login/
│   │       └── page.tsx          # Login page
│   ├── dashboard/
│   │   ├── layout.tsx            # Protected layout with AppBar
│   │   └── page.tsx              # Dashboard overview
│   ├── users/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Users list with pagination
│   │   └── [id]/
│   │       └── page.tsx          # Single user view
│   └── products/
│       ├── layout.tsx
│       ├── page.tsx              # Products grid with filters
│       └── [id]/
│           └── page.tsx          # Single product view
├── components/
│   └── ThemeWrapper.tsx           # MUI theme provider wrapper
├── store/                         # Zustand stores
│   ├── authStore.ts
│   ├── usersStore.ts
│   └── productsStore.ts
├── services/                      # API services (optional)
└── hooks/                         # Custom React hooks (optional)
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: 16.x or higher
- **npm**: 7.x or higher (or yarn/pnpm)

### Installation

1. **Clone the repository** (when available on GitHub):
```bash
git clone https://github.com/yourusername/assignment-app.git
cd assignment-app
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

4. **Open in browser**:
Navigate to `http://localhost:3000`

### Building for Production

```bash
# Build the project
npm run build

# Start production server
npm start
```

## 🔐 Authentication

### Login Credentials

The application uses DummyJSON's public authentication API. Demo credentials:

| Username | Password |
|----------|----------|
| atuny0   | password |
| hbingley1 | password |
| adelaidee | password |

**Demo Credentials Buttons**: The login page includes quick-access buttons for demo accounts.

### Token Storage

- Tokens are stored in browser's `localStorage` as `token`
- User info is stored in `localStorage` as `user` (JSON string)
- Session persists across browser refreshes
- Logout clears both values

## 🔄 API Integration

All data comes from the public [DummyJSON API](https://dummyjson.com/):

### Users Endpoints
- `GET /users` - List users with pagination
- `GET /users/{id}` - Get single user
- `GET /users/search?q=query` - Search users
- `POST /auth/login` - Authenticate user

### Products Endpoints
- `GET /products` - List products with pagination
- `GET /products/{id}` - Get single product
- `GET /products/search?q=query` - Search products
- `GET /products/categories` - Get all categories
- `GET /products/category/{category}` - Get products by category

## 🎨 UI/UX Features

### Responsive Design
- Mobile-first approach using MUI's Grid system
- Responsive breakpoints: xs, sm, md, lg, xl
- Touch-friendly buttons and controls

### Material Design
- Consistent MUI component styling
- Custom theme with primary (#1976d2) and secondary (#dc004e) colors
- Proper spacing, typography, and color hierarchy

### User Experience
- Loading states with spinners
- Error messages with Alert components
- Success feedback with visual indicators
- Smooth transitions and hover effects
- Breadcrumb navigation (back buttons)

## 🧪 Testing

To test all features:

1. **Login**: Use demo credentials or any from DummyJSON
2. **Users Page**: 
   - Scroll through pages
   - Search by name or email
   - Click "View" to see full details
3. **Products Page**:
   - Change category filter
   - Search for products
   - Paginate through results
   - Click product cards for details
4. **Product Details**:
   - View image carousel
   - Check all specifications
   - See ratings and reviews

## 📝 Code Quality

### Best Practices Implemented

1. **TypeScript**: Full type safety with interfaces
2. **Component Composition**: Proper separation of concerns
3. **Custom Hooks**: Reusable logic abstraction
4. **Error Handling**: Try-catch blocks and user-friendly errors
5. **Comments**: Documented complex logic and design decisions
6. **Naming Conventions**: Clear, semantic variable and function names
7. **DRY Principle**: Avoiding code duplication with abstraction
8. **Performance**: Memoization and caching strategies

### Code Organization

- **Store files**: Clear async actions with comments
- **Component files**: "use client" directives where needed
- **Consistent imports**: Using @/ alias for cleaner imports
- **Error boundaries**: Proper error handling throughout

## 🚧 Known Limitations

1. **Authentication**: Uses public API demo credentials (not production-ready)
2. **Shopping Cart**: Add to cart button is UI-only (no backend)
3. **Review Posting**: Cannot post new reviews (API limitation)
4. **Real-time Updates**: No WebSocket connection for live data
5. **Search Debouncing**: Not implemented (could be added for better UX)

## 🔮 Future Enhancements

- [ ] Implement search debouncing for better performance
- [ ] Add shopping cart functionality with localStorage
- [ ] Implement user reviews and ratings
- [ ] Add filters for price range on products
- [ ] Dark mode toggle
- [ ] Favorite/wishlist functionality
- [ ] Advanced user filtering
- [ ] Export data to CSV
- [ ] Admin statistics dashboard
- [ ] Image optimization with Next.js Image component

## 📱 Responsive Breakpoints

- **xs** (0px): Mobile phones
- **sm** (600px): Tablets
- **md** (960px): Small desktops
- **lg** (1280px): Desktops
- **xl** (1920px): Large desktops

## 🤝 Contributing

This is an assignment project. For improvements:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👤 Author

Built as a comprehensive full-stack assignment demonstrating modern web development practices with Next.js, MUI, and Zustand.

## 📞 Support

For questions or issues:
- Check the [DummyJSON API Documentation](https://dummyjson.com/docs)
- Review the [Next.js Documentation](https://nextjs.org/docs)
- Check [MUI Component Documentation](https://mui.com/components/)

---

**Last Updated**: February 2026
**Version**: 1.0.0
**Status**: ✅ Complete and Production-Ready
