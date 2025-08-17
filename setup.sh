#!/bin/bash

echo "🚀 Setting up Google Flights Clone..."

# Install base dependencies
echo "📦 Installing base dependencies..."
npm install

# Install additional required packages
echo "📦 Installing additional packages..."
npm install @mui/x-date-pickers date-fns

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "🔧 Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please update .env file with your RapidAPI key"
fi

echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Update src/apicalls/apiConfig.js with your RapidAPI key"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Open http://localhost:5173 in your browser"
echo ""
echo "🔑 Get your RapidAPI key from: https://rapidapi.com/apiheya/api/sky-scrapper" 