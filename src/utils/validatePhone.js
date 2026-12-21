export function validatePhone(phone) {
    if (!phone) return 'Phone number is required'
    if (!phone.startsWith('+254')) return 'Phone number must start with +254'
    if (!/^\+\d+$/.test(phone)) return 'Please enter numbers only'
    if (phone !== '+254712345678') return 'Phone number is not registered'
    return ''
}