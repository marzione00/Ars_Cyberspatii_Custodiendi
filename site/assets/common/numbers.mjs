// Numbers as they are written in the language of the page.
import { LOCALE } from './i18n.mjs';

export const whole = value => value.toLocaleString(LOCALE);
/** A number with a fixed count of decimal digits. */
export const decimal = (value, digits) =>
  value.toLocaleString(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits });
/** A power written with a raised exponent: power(2, 12) is 2¹². */
export const power = (base, exponent) => base + String(exponent).replace(/\d/g, digit => '⁰¹²³⁴⁵⁶⁷⁸⁹'[digit]);
