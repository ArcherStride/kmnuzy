// free signals: https://194-242-56-10.sslip.io/m/gh
import type {Cookie} from 'playwright';

export function toCookieString(cookies: Cookie[]) {
  return cookies.map(cookie => `${cookie.name}=${cookie.value}`).join('; ');
}
