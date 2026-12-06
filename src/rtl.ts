import { I18nManager, Platform } from 'react-native';

/**
 * Arabic-only app: layout direction is fixed to RTL and applied explicitly with
 * Yoga's `direction: 'rtl'` on the app root (see src/app/_layout.tsx), so the
 * layout is identical on iOS, Android and web and never depends on the OS
 * having flipped I18nManager (which only takes effect after an app restart).
 *
 * Native RTL auto-flipping is therefore switched off on purpose: with it on,
 * `direction: 'rtl'` could be applied twice and rows would flip back.
 */
I18nManager.allowRTL(false);
I18nManager.forceRTL(false);

if (Platform.OS === 'web' && typeof document !== 'undefined') {
  document.documentElement.lang = 'ar';
  document.documentElement.dir = 'rtl';
}
