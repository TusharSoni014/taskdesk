// Where the phone app comes from (docs/RELEASING.md, "Update channels"). One place for the web (GetPhoneApp.tsx shows
// them as QR codes, so nobody copies a link to the phone) and the server (server/track.ts).

/** The iPhone app on the App Store (Taskdesk: AI Agents): the stable channel and the link people get first. */
export const APP_STORE = 'https://apps.apple.com/app/id6838464799';
/** The iPhone app's public TestFlight beta: the beta channel, offered next to the App Store. */
export const TESTFLIGHT_PUBLIC = 'https://testflight.apple.com/join/5MjGPRa6';
/** Google Play's open testing: the opt-in page. */
export const PLAY_OPT_IN = 'https://play.google.com/apps/testing/dev.taskdesk.mobile';
/** The Android app's Google Play page. */
export const PLAY_STORE = 'https://play.google.com/store/apps/details?id=dev.taskdesk.mobile';
