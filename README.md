# COMP3074 Assignment 2 – Pay Calculator

An Expo React Native app with a Pay Calculator and an About screen.

## Run on Android

1. Start an Android virtual device from Android Studio Device Manager.
2. Install Expo Go for SDK 54 on the emulator if needed.
3. From the project folder, run `npm ci` then `npm run android`.

Enter the tax rate as a percentage (15 means 15%). Tax is calculated on regular pay.

| Hours | Hourly rate | Tax rate | Pay | Overtime pay | Total pay | Tax |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 40 | $20 | 15% | $800 | $0 | $800 | $120 |
| 45 | $20 | 15% | $800 | $150 | $950 | $120 |

Use the navigation drawer to open About and **Back to Main** to return.
