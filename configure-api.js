#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 API Configuration Helper');
console.log('============================\n');

console.log('To configure your RapidAPI key, you have two options:\n');

console.log('Option 1: Direct Configuration (Quick)');
console.log('1. Open src/apicalls/apiConfig.js');
console.log('2. Replace "YOUR_RAPIDAPI_KEY" with your actual API key');
console.log('3. Save the file\n');

console.log('Option 2: Environment Variable (Recommended)');
console.log('1. Create a .env file in the root directory');
console.log('2. Add: VITE_RAPIDAPI_KEY=your-actual-api-key-here');
console.log('3. Save the file\n');

console.log('To get your RapidAPI key:');
console.log('1. Go to: https://rapidapi.com/apiheya/api/sky-scrapper');
console.log('2. Sign up/Login to RapidAPI');
console.log('3. Subscribe to the Sky Scrapper API (usually free)');
console.log('4. Copy your API key from the dashboard\n');

console.log('After configuring the API key, restart your development server:');
console.log('npm run dev\n');

console.log('✅ Your flight search should then work properly!'); 