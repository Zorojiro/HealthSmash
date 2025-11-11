# 💪 HealthSmash - Six Pack in 30 Days

<div align="center">
  
![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61DAFB?logo=react)
![Expo](https://img.shields.io/badge/Expo-~54.0-000020?logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-~5.9.2-3178C6?logo=typescript)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**Your personal fitness companion for achieving your fitness goals in 30 days!**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Screenshots](#-screenshots) • [Tech Stack](#-tech-stack) • [Contributing](#-contributing)

</div>

---

## 📖 About

HealthSmash is a comprehensive fitness mobile application designed to help users achieve their fitness goals through personalized workout plans. With a focus on building a six-pack in 30 days, the app provides tailored exercises for different body parts including full body, abs, arms, chest, and legs.

### ✨ Key Highlights

- 🎯 **Personalized Experience**: Custom onboarding flow to understand your fitness level and goals
- 🏋️ **Diverse Workouts**: Multiple workout categories including Full Body, Abs, Arms, Chest, and Legs
- 📊 **Progress Tracking**: Monitor calories burned, workout minutes, and completed exercises
- 💡 **Smart Guidance**: Animated exercise demonstrations with set counts
- 🎨 **Modern UI**: Clean, intuitive interface with smooth animations
- 📱 **Cross-Platform**: Built with React Native for iOS and Android

---

## 🚀 Features

### 🔐 Personalized Onboarding Flow
- **Gender Selection**: Customize your experience based on gender
- **Focus Area**: Choose specific body areas (Full Body, Arms, Chest, Abs, Legs)
- **Fitness Goals**: Select from Lose Weight, Build Muscle, or Keep Fit
- **Motivation**: Define what drives you (Confidence, Stress Relief, Health, Energy)
- **Fitness Level**: Assess your current ability (Beginner, Intermediate, Advanced)
- **Activity Level**: Set your daily activity baseline
- **Body Metrics**: Input height and weight for personalized tracking
- **Weekly Goals**: Set your target workout days per week

### 🏋️ Workout Categories

#### Full Body (7x4 Challenge)
- Jumping Jacks
- Inclined Push-ups
- Wide Arm Push-ups
- Cobra Stretch
- Chest Stretch

#### Abs Beginner
- Jumping Jacks
- Mountain Climbers
- Heel Touch
- Plank
- Leg Raises

#### Arm Beginner
- Arm Raises
- Tricep Dips
- And more...

#### Chest Beginner
- Decline Push-ups
- Hindu Push-ups
- Knee Push-ups
- And more...

### 📊 Progress Tracking
- Real-time calorie counter
- Workout duration tracking
- Completed exercises counter
- Progress visualization

### 🗂️ Tab Navigation
- **Home**: Dashboard with fitness cards and daily challenges
- **Explore**: Browse all workout categories
- **Profile**: User settings and personal information

---

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac only) or Android Studio

### Setup Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/healthsmash.git
cd healthsmash
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start the development server**
```bash
npx expo start
```

4. **Run on your preferred platform**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your physical device

---

## 🎮 Usage

### First Time Setup

1. Launch the app
2. Complete the onboarding flow:
   - Select your gender
   - Choose focus areas
   - Set fitness goals
   - Define your motivation
   - Assess your fitness level
   - Set activity level
   - Input body metrics (height & weight)
   - Set weekly workout goals

### Daily Workout

1. Open the app and view your dashboard
2. Select a fitness card (Full Body, Abs, Arms, Chest, or Legs)
3. Follow the animated exercise demonstrations
4. Complete the specified sets for each exercise
5. Track your progress (calories, minutes, workouts)

### Profile Management

- View and edit personal information
- Update fitness goals
- Track overall progress

---

## 🛠️ Tech Stack

### Frontend
- **React Native** (0.81.5) - Cross-platform mobile framework
- **Expo** (~54.0) - Development platform
- **TypeScript** (~5.9.2) - Type-safe JavaScript
- **Expo Router** (~6.0) - File-based navigation

### Navigation
- **React Navigation** (v7) - Navigation library
- **Bottom Tabs** - Tab-based navigation
- **Native Stack** - Stack navigation

### UI Components
- **Expo Vector Icons** - Icon library
- **React Native Gesture Handler** - Touch and gesture handling
- **React Native Reanimated** - Smooth animations
- **Flash List** - Performant list component

### State Management
- **React Context API** - Global state management
- **AsyncStorage** - Local data persistence

### Additional Libraries
- **Expo Image Picker** - Profile image selection
- **Expo Haptics** - Tactile feedback
- **Expo Status Bar** - Status bar customization
- **React Native Ruler Picker** - Height/weight picker

---

## 📱 Screenshots

_Coming soon - Add screenshots of your app here_

---

## 📁 Project Structure

```
HealthSmash/
├── app/                      # Main application code
│   ├── (tabs)/              # Tab-based screens
│   │   ├── index.tsx        # Home screen
│   │   ├── explore.tsx      # Explore workouts
│   │   └── profile.tsx      # User profile
│   ├── onboarding/          # Onboarding flow screens
│   │   ├── profile-setup.tsx
│   │   ├── gender.tsx
│   │   ├── focus-area.tsx
│   │   ├── fitness-goals.tsx
│   │   ├── motivation.tsx
│   │   ├── fitness-level.tsx
│   │   ├── activity-level.tsx
│   │   ├── body-metrics.tsx
│   │   └── weekly-goal.tsx
│   ├── fit.tsx              # Individual exercise screen
│   ├── workout.tsx          # Workout session screen
│   └── rest.tsx             # Rest screen between sets
├── components/              # Reusable components
│   ├── FitnessCards.js
│   └── ui/                  # UI components
├── constants/               # App constants and themes
├── data/                    # Fitness data and exercises
│   └── fitness.js
├── hooks/                   # Custom React hooks
├── assets/                  # Images and media
└── Context.js               # Global context provider
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Maintain consistent code formatting (use ESLint)
- Write meaningful commit messages
- Add comments for complex logic
- Test on both iOS and Android platforms

---

## 🐛 Known Issues & Fixes

Check the `docs/FIXES_SUMMARY.md` file for a list of resolved issues and their solutions.

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

## 🙏 Acknowledgments

- Exercise GIF animations from various fitness resources
- Expo team for the amazing development platform
- React Native community for continuous support

---

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.

---

<div align="center">

**Made with ❤️ and 💪**

⭐ Star this repo if you find it helpful!

</div>
