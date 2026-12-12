/**
 * Single switch for the Christmas theme.
 * Set XMAS_VAR=true (in .env.local / hosting env) to enable.
 * Remove or set to anything else in January to turn it all off.
 */
export const XMAS_ENABLED = process.env.XMAS_ENABLED === "true";
