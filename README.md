# NextGen Market Analyzer

A modern, responsive financial analytics platform built with React, Next.js, and TailwindCSS. This application provides comprehensive portfolio analysis and individual stock evaluation tools with a clean, professional fintech interface.

## 🚀 Features

### Portfolio Analyzer Dashboard
- **Portfolio Diversification Checker**: Interactive pie chart showing sector allocation with overlap score
- **Risk Level Widget**: Visual risk assessment with color-coded indicators
- **Performance Metrics**: Key performance indicators including returns, volatility, and Sharpe ratio
- **AI-Powered Recommendations**: Personalized insights for portfolio optimization
- **Additional Metrics**: Total value, holdings count, dividend yield, and beta

### Stock Evaluator
- **Stock Analysis**: Comprehensive financial metrics (P/E, EPS, Dividend Yield, Market Cap)
- **AI Recommendations**: Intelligent buy/sell/hold recommendations with scoring
- **Technical Analysis**: RSI, moving averages, support/resistance levels
- **Analyst Consensus**: Summary of analyst ratings and opinions
- **Interactive Charts**: Price performance visualization (placeholder)

### Design & UX
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Modern UI**: Clean, professional fintech aesthetic inspired by Stripe/Robinhood
- **Smooth Animations**: Subtle hover effects and card animations
- **Accessibility**: Proper contrast ratios and keyboard navigation

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **Fonts**: Inter (Google Fonts)
- **Icons**: Lucide React (SVG icons)
- **Charts**: Custom SVG implementations
- **Theme**: CSS custom properties with dark mode support

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and theme variables
│   ├── layout.tsx           # Root layout with font configuration
│   ├── page.tsx             # Portfolio Analyzer Dashboard
│   └── stock-evaluator/
│       └── page.tsx         # Stock Evaluator page
└── components/
    ├── Header.tsx           # Navigation header with theme toggle
    ├── Card.tsx             # Base card component
    ├── AnimatedCard.tsx     # Animated card wrapper
    ├── PortfolioDiversification.tsx  # Sector allocation pie chart
    ├── RiskLevelWidget.tsx  # Risk assessment widget
    ├── PerformanceMetrics.tsx        # Performance indicators
    └── Recommendations.tsx  # AI recommendations panel
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Error**: Red (#ef4444)
- **Neutral**: Slate grays

### Typography
- **Font Family**: Inter (sans-serif)
- **Headings**: Bold weights (600-700)
- **Body**: Regular weight (400)
- **Captions**: Medium weight (500)

### Spacing
- **Container**: Max-width with responsive padding
- **Grid**: CSS Grid with responsive breakpoints
- **Cards**: Consistent padding and margins
- **Components**: 8px base unit spacing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nextgen-market-analyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Key Components

### Header
- Logo and branding
- Navigation between Portfolio Analyzer and Stock Evaluator
- Dark/light mode toggle
- User profile menu (placeholder)

### Portfolio Diversification
- Interactive pie chart with sector breakdown
- Color-coded legend
- Overlap score indicator
- Hover effects on chart segments

### Risk Level Widget
- Visual risk score (0-100)
- Color-coded risk levels (Low/Medium/High)
- Progress bar animation
- Contextual recommendations

### Performance Metrics
- Key financial ratios
- Trend indicators
- Mini performance chart
- Comparison with benchmarks

### Stock Evaluator
- Ticker symbol input
- Real-time analysis (mock data)
- Comprehensive financial metrics
- AI recommendation engine
- Technical analysis indicators

## 🔧 Customization

### Theme Variables
Modify colors in `src/app/globals.css`:

```css
:root {
  --primary: #3b82f6;
  --secondary: #f1f5f9;
  --background: #ffffff;
  --foreground: #0f172a;
  /* ... */
}
```

### Component Styling
All components use TailwindCSS classes and can be customized by modifying the className props.

## 📊 Data Structure

### Portfolio Data
```typescript
interface PortfolioData {
  totalValue: number;
  holdings: number;
  sectors: SectorAllocation[];
  riskScore: number;
  performance: PerformanceMetrics;
}
```

### Stock Data
```typescript
interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  pe: number;
  eps: number;
  dividendYield: number;
  marketCap: string;
  recommendation: RecommendationType;
  recommendationScore: number;
}
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Compatible with Next.js
- **AWS Amplify**: Full-stack deployment
- **Docker**: Containerized deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎨 Inspiration

- **Stripe Dashboard**: Clean, professional design
- **Robinhood**: Intuitive financial interface
- **Modern Fintech**: Card-based layouts and data visualization

---

Built with ❤️ using Next.js, TypeScript, and TailwindCSS