// Shared helpers for remembering the derived key between page loads.
function saveKey(keyData) {
    try {
        sessionStorage.setItem('hashedPassword', JSON.stringify(keyData))
    } catch (e) {
        // Storage can be unavailable (private mode, disabled cookies).
        console.warn('Unable to save password', e)
    }
}

function loadKey() {
    try {
        const stored = sessionStorage.getItem('hashedPassword')
        if (!stored) return null
        const keyData = JSON.parse(stored)
        if (!keyData) {
            clearKey()
            return null
        }
        return keyData
    } catch {
        clearKey()
        return null
    }
}

function clearKey() {
    try {
        sessionStorage.removeItem('hashedPassword')
    } catch {}
}
