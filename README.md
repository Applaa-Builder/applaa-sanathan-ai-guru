# Cosmic Guide - Astrology App

A beautiful React Native mobile application for exploring astrology, horoscopes, and cosmic insights.

## Features

### Implemented Features
- ✅ Daily horoscopes for all zodiac signs
- ✅ Detailed zodiac sign information and compatibility
- ✅ Birth chart generation and analysis
- ✅ Love compatibility calculator
- ✅ User authentication (sign up, sign in, guest mode)
- ✅ User profile with birth details
- ✅ Personalized readings based on user's zodiac sign
- ✅ Explore various astrology tools and readings

### Planned Features
- 🔄 Tarot card readings
- 🔄 Numerology reports
- 🔄 Moon phase tracking
- 🔄 Chinese zodiac information
- 🔄 Vedic astrology insights
- 🔄 Push notifications for daily horoscopes
- 🔄 Save favorite readings
- 🔄 Dark mode support

## Technical Implementation

### Architecture
- **State Management**: Zustand for global state with AsyncStorage persistence
- **Navigation**: Expo Router for file-based routing
- **UI Components**: Custom-built components with React Native's StyleSheet
- **Authentication**: Mock authentication system (ready for backend integration)
- **Data Persistence**: AsyncStorage for local data storage

### Key Components
- **GradientButton**: Reusable button with gradient background
- **FeatureCard**: Card component for displaying features
- **ZodiacSignCard**: Card for displaying zodiac sign information
- **HoroscopeCard**: Card for displaying daily horoscopes
- **InputField**: Reusable text input component with validation

### Screens
- **Home**: Main dashboard with daily horoscope and quick access to features
- **Readings**: Various reading options (tarot, numerology, etc.)
- **Tools**: Astrology tools (birth chart, moon phases, etc.)
- **Profile**: User profile with birth details and settings
- **Zodiac Sign**: Detailed information about each zodiac sign
- **Horoscope**: Daily horoscope for selected sign
- **Birth Chart**: Personalized birth chart analysis
- **Compatibility**: Love compatibility calculator

### Data Stores
- **AuthStore**: Manages user authentication and profile data
- **AstrologyStore**: Manages astrological data and calculations

## Design
The app features a clean, modern design with a light color scheme and subtle gradients. The UI is intuitive and user-friendly, with a focus on readability and visual appeal.

### Color Palette
- Primary: Purple (#8A56FF)
- Secondary: Orange (#FF9F56)
- Background: Light gray (#F8F9FE)
- Text: Dark gray (#333333)

### Typography
- Clean, sans-serif fonts
- Bold headings
- Readable body text

## Getting Started

### Prerequisites
- Node.js
- Expo CLI
- React Native development environment

### Installation
1. Clone the repository
2. Install dependencies: `npm install` or `yarn install`
3. Start the development server: `npm start` or `yarn start`
4. Open the app on your device or emulator

## Usage
- Browse daily horoscopes without signing in
- Create an account to save your birth details
- Generate your personal birth chart
- Explore zodiac signs and compatibility
- Access various astrology tools and readings

## License
This project is licensed under the MIT License.