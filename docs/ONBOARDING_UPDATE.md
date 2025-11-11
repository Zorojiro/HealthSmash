# Onboarding Flow - Updated

## New Order:
1. **Gender** (12.5%) - Select Male/Female with images
2. **Focus Area** (25%) - Multi-select body parts with body image
3. **Main Goals** (37.5%) - Lose Weight/Build Muscle/Keep Fit
4. **Motivation** (50%) - What motivates you
5. **Push-ups** (62.5%) - Fitness level assessment
6. **Activity Level** (75%) - Current activity status
7. **Weekly Goal** (87.5%) - Training days per week
8. **Body Metrics** (100%) - Weight & Height with interactive ruler pickers

## Key Updates:

### 1. Gender Screen (First Screen)
- Now uses man.png and woman.png images
- No back button (first screen)
- Progress: 12.5%
- Navigates to Focus Area

### 2. Body Metrics Screen (Last Screen)
- Integrated `react-native-ruler-picker` library
- **Interactive Weight Picker**: Scroll to select weight (50-400 lbs or 20-200 kg)
- **Interactive Height Picker**: 
  - FT mode: Separate pickers for feet (3-8) and inches (0-11)
  - CM mode: Single picker (100-250 cm)
- **Unit Toggle**: Click kg/lbs or cm/ft to switch units (auto-converts values)
- **Real-time Updates**: Values update as you scroll the picker
- Progress: 100%
- Button changed to "COMPLETE"
- Saves onboardingComplete flag
- Navigates to main app

### 3. All Screens Now Interactive:
- ✅ Gender: Click to select
- ✅ Focus Area: Multi-select with visual feedback
- ✅ Goals: Select with image cards
- ✅ Motivation: Select motivation
- ✅ Push-ups: Select fitness level
- ✅ Activity Level: Select activity
- ✅ Weekly Goal: Select 1-7 days + start day dropdown
- ✅ Body Metrics: Scroll ruler pickers for weight & height

## Required Assets:
Place these images in `assets/images/`:
- `man.png` - Male body illustration
- `woman.png` - Female body illustration

You can use the images from your attachments or similar fitness illustrations.

## Library Used:
```bash
npm i react-native-ruler-picker
```

Reference: https://reactscript.com/customizable-ruler-picker/

All components are now fully functional with no dummy data!
