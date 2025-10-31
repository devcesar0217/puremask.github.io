/*
 * PureMask.js
 * Simple data masking library for sensitive information.
 * Author: Cesar Dev
 * Version: 1.0.0
 */

const PureMask = (function() {

    // Mask credit card number
    function maskCreditCard(cardNumber) {
        if (!cardNumber) return '';
        const str = String(cardNumber);
        if (str.length <= 4) return '****';
        const lastFour = str.slice(-4);
        const maskedPart = '*'.repeat(str.length - 4);
        return maskedPart + lastFour;
    }

    // Mask email address
    function maskEmail(email) {
        if (!email || !email.includes('@')) return 'Invalid email';
        const [localPart, domain] = email.split('@');
        const visibleLocal = localPart.slice(0, 2);
        const maskedLocal = visibleLocal + '*'.repeat(Math.max(localPart.length - 2, 0));
        const domainVisible = domain.slice(0, 2) + '*'.repeat(Math.max(domain.length - 4, 0)) + domain.slice(-2);
        return `${maskedLocal}@${domainVisible}`;
    }

    // Mask phone number
    function maskPhone(phone) {
        if (!phone) return '';
        const digits = phone.replace(/\D/g, '');
        if (digits.length < 4) return '****';
        let maskedDigits = '*'.repeat(digits.length - 4) + digits.slice(-4);
        let maskedIndex = 0;

        // Preserve formatting
        return phone.replace(/\d/g, () => maskedDigits[maskedIndex++] || '');
    }

    // Auto-detect and mask
    function mask(value) {
        if (typeof value !== 'string') return value;
        if (value.includes('@')) return maskEmail(value);
        if (value.replace(/\D/g, '').length >= 7) return maskPhone(value);
        return maskCreditCard(value);
    }

    // Public API
    return {
        maskCreditCard,
        maskEmail,
        maskPhone,
        mask,
    };

})();

// Export for Node.js or browser
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = PureMask;
} else {
    window.PureMask = PureMask;
}
