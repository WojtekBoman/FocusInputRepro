# Focus Input Repro

Minimal repro for focus/blur input issues with React Navigation and `autoFocus` inputs.

## Bug

When navigating to a screen with an `autoFocus` input, the input gains focus and then immediately loses it (onFocus followed by onBlur). Reproducible with both React Native `TextInput` and `MarkdownTextInput` from @expensify/react-native-live-markdown.

## Routes

- **/** – Home with links to both input pages
- **/rn-text-input** – React Native `TextInput` with `autoFocus`
- **/live-markdown** – `MarkdownTextInput` from @expensify/react-native-live-markdown with `autoFocus`

## Run

```bash
npm install
npm run web    # or: npm start, npm run ios, npm run android
```

Open DevTools console to see focus/blur logs when navigating between routes.

## Test Steps

1. Start the app: `npm run web` (or `npm start` / `npm run ios` / `npm run android`).
2. Open DevTools console (F12 or Cmd+Option+I).
3. From the home screen, tap **/rn-text-input** or **/live-markdown**.
4. Observe the console logs.

**Expected:** `onFocus - gained focus` only (input stays focused).

**Actual:** `onFocus - gained focus` followed by `onBlur - lost focus` (input loses focus immediately after gaining it).

Both routes reproduce the same bug.
