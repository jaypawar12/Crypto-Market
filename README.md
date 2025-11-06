# SnepiTech Crypto Market Dashboard

A modern, responsive cryptocurrency market dashboard built with React, TypeScript, and Vite. This application provides real-time cryptocurrency data and analytics using the CoinGecko API, featuring a sleek dark theme with gradient styling.

## 🚀 Features

- **Real-time Data**: Fetches live cryptocurrency market data from CoinGecko API
- **Responsive Design**: Optimized for desktop and mobile devices
- **Modern UI**: Dark gradient theme with TailwindCSS styling
- **TypeScript**: Fully typed for better development experience
- **Fast Development**: Powered by Vite for lightning-fast builds and HMR

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS 4
- **HTTP Client**: Axios
- **Linting**: ESLint with TypeScript support
- **Icons**: Heroicons (via SVG)

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager

## 🔧 Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/snepitech-app.git
   cd snepitech-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code issues

## 🏗️ Project Structure

```
src/
├── Components/
│   ├── Header.tsx          # Application header with logo and title
│   ├── TableContainer.tsx  # Main table wrapper component
│   └── TableData.tsx       # Table rows for crypto data
├── Services/
│   └── cryptoService.ts    # API service for CoinGecko integration
├── Types/
│   └── cryptoType.ts       # TypeScript interfaces for crypto data
├── assets/
│   └── react.svg           # React logo asset
├── App.tsx                 # Main application component
├── index.css               # Global styles and Tailwind imports
└── main.tsx                # Application entry point
```

## 🌐 API Integration

This application uses the [CoinGecko API](https://www.coingecko.com/en/api) to fetch cryptocurrency market data. The API provides:

- Current prices in USD
- Market capitalization
- 24-hour price changes
- Trading volumes
- And more market metrics

**Note**: The free tier of CoinGecko API has rate limits. For production use, consider upgrading to a paid plan.

## 🎨 Styling

The application uses TailwindCSS for styling with a custom dark theme featuring:

- Gradient backgrounds (gray-900 to gray-950)
- Blue to purple accent colors
- Responsive grid layouts
- Modern card designs

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [CoinGecko API](https://www.coingecko.com/) for providing cryptocurrency data
- [React](https://reactjs.org/) for the UI framework
- [Vite](https://vitejs.dev/) for the build tool
- [TailwindCSS](https://tailwindcss.com/) for the styling framework

---

Built with ❤️ using React and TypeScript
