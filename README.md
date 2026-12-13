# expo-router 58.1.0: `useFocusEffect` never runs on the screen a `Stack.Protected` guard falls back to

## What it shows

`app/_layout.tsx` renders a `Stack` whose `index` route is protected by `signedIn` and whose
`login` route is protected by `!signedIn`, with `signedIn = false`. A cold start at `/` lands on
`index`, which the guard blocks, so the Stack shows `login` instead.

`app/login.tsx` shows, on screen and in the Metro log (`[repro] …`):

- how often its `useFocusEffect` callback ran;
- `useIsFocused()`;
- `navigation.isFocused()`, read in an effect at mount and again 2 s later.

## Steps

```sh
bun install                 # or npm install
npx expo run:ios            # development build on an iOS simulator
```

Terminate the app and launch it again from the home screen a few times (cold starts at `/`).

## Expected

```
useFocusEffect runs: 1
useIsFocused(): true
navigation.isFocused(): true at mount, true after 2 s
```

`useFocusEffect` and `navigation.isFocused()` agree with `useIsFocused()`. This is what
expo-router 58.0.35 shows.

## Actual (expo-router 58.1.0)

```
useFocusEffect runs: 0
useIsFocused(): true
navigation.isFocused(): false at mount, true after 2 s
```

The focus effect never runs, though the screen is visible and focused. A cold start directly at
`/login` (`protectedfocusrepro://login`) does not show the bug.

## Switching versions

`package.json` pins `expo-router` exactly:

```sh
bun add expo-router@58.1.0 --exact     # bug
bun add expo-router@58.0.35 --exact    # works
npx expo start --clear
```

The iOS native code of expo-router is identical in both versions, so one development build serves
both; restart Metro with `--clear` after switching.
