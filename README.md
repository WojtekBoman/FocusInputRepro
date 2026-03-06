# Focus Input Repro

Minimal repro for focus/blur input issues with React Native TextInput and @expensify/react-native-live-markdown.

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

### RN TextInput (bug: focus then onBlur)

1. Start the app: `npm run web`.
2. Open DevTools console (F12 or Cmd+Option+I).
3. From the home screen, tap **/rn-text-input**.
4. Observe the console logs.

**Expected:** `[RN TextInput] onFocus - gained focus` only (input stays focused).

**Actual:** `[RN TextInput] onFocus - gained focus` followed by `[RN TextInput] onBlur - lost focus` (input loses focus immediately after gaining it).

### Live Markdown (works correctly)

1. Start the app and open DevTools console.
2. From the home screen, tap **/live-markdown**.
3. Observe the console logs.

**Expected:** `[MarkdownTextInput] onFocus - gained focus` only (input stays focused).

**Actual:** Matches expected. Input gains focus and remains focused.
