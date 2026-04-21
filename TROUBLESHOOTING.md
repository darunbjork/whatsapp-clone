# Project Troubleshooting

## Issue: FlashList "Property estimatedItemSize does not exist"
**Status:** Resolved (Day 4)

### The Problem
After upgrading to **Expo 54** and **React 19**, the TypeScript compiler stopped recognizing specific props for the `@shopify/flash-list` component. Even though the code was correct, TypeScript treated the component like a standard list that doesn't support performance optimization props.

### The Cause
TypeScript "Definitions" (the rules for the code) in the FlashList library are currently optimized for React 18. React 19 changed how component types are handled, causing a "misunderstanding" between the library and the compiler.

### The Solution
1. **Entry Point:** Changed `package.json` "main" to `expo/AppEntry` to ensure Expo's compiler handles library types correctly.
2. **Type Casting:** Temporarily forced TypeScript to ignore the strict type check on the FlashList component by using a constant: 
   `const List = FlashList as any;`
3. **Cache Clear:** Restarted the environment with `npx expo start -c` to wipe out old version data.

### How to verify
- VSCode "Problems" tab should be empty.
- Chat list should scroll smoothly on the physical device with no "Red Screen" errors.