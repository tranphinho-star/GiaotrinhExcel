/* ===== Auth.js - Login Gate ===== */
/* Credentials are verified via SHA-256 hash comparison.      */
/* Plaintext username/password are NEVER stored in this file. */

(function () {
    'use strict';

    // SHA-256 hash of "username:password" — plaintext never committed
    const CREDENTIALS_HASH = '64da99c1fbac6d7c4a6584372add6199776610b9262c06b3f628ff6cac1cac54';

    const AUTH_KEY = 'gtexcel_auth';
    const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

    /**
     * Compute SHA-256 hex digest using Web Crypto API
     */
    async function sha256(str) {
        const buf = new TextEncoder().encode(str);
        const hash = await crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(hash))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    }

    /**
     * Check if user has a valid (non-expired) session
     */
    function isAuthenticated() {
        try {
            const data = JSON.parse(localStorage.getItem(AUTH_KEY));
            if (data && data.ts && (Date.now() - data.ts < SESSION_DURATION)) {
                return true;
            }
        } catch (e) { /* ignore */ }
        return false;
    }

    /**
     * Verify credentials by comparing SHA-256 hash
     */
    async function verify(user, pass) {
        const hash = await sha256(user + ':' + pass);
        return hash === CREDENTIALS_HASH;
    }

    /**
     * Save authenticated session to localStorage
     */
    function saveSession() {
        localStorage.setItem(AUTH_KEY, JSON.stringify({ ts: Date.now() }));
    }

    /**
     * Clear session (logout)
     */
    function logout() {
        localStorage.removeItem(AUTH_KEY);
        location.reload();
    }

    // Expose globally
    window.Auth = { isAuthenticated, verify, saveSession, logout };
})();
