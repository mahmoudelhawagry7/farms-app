import { I18nManager } from 'react-native';

/**
 * Arabic app: force right-to-left layout.
 * Must run before the first render (imported first in index.ts).
 * On Android/iOS the layout flips from the first launch of a fresh install in
 * most cases; if the OS had already started the app as LTR, it flips on the
 * next cold start (close the app fully and open it again).
 */
I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

export const isRTL = true;

// Web preview: make the browser itself right-to-left so logical styles (start/end) resolve correctly.
import { Platform } from 'react-native';
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'ar';
}
