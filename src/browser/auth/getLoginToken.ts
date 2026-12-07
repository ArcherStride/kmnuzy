// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type {Cookie} from 'playwright';

export function getLoginToken(cookies: Pick<Cookie, 'name' | 'value'>[]) {
  const loginCookie = cookies.find(cookie => cookie.name === 'LOGIN_TOKEN');
  return loginCookie?.value;
}
