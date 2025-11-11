# Installation Commands

## Required Dependencies

Run these commands to install the required dependencies for the ruler picker:

```bash
cd "c:\Users\shubh\Desktop\Work\HCI\HealthSmash"

# Install @shopify/flash-list (required by react-native-ruler-picker)
npm install @shopify/flash-list

# If you haven't already installed react-native-ruler-picker
npm install react-native-ruler-picker
```

## Why @shopify/flash-list?

The `react-native-ruler-picker` library uses `@shopify/flash-list` internally for optimized list rendering. This is a peer dependency that needs to be installed separately.

## After Installation

After running the above commands:
1. Stop the Metro bundler (Ctrl+C)
2. Clear Metro cache: `npx expo start -c`
3. Or restart with: `npm start`

## Alternative: If you prefer not to use the ruler picker

If you want to avoid the additional dependency, I can create a simpler custom picker component using ScrollView instead. Let me know!
