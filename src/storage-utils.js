// The derived key is stored per book, keyed by the encryption salt, so that
// separate books served from the same origin do not overwrite each other.
function storageKey(salt) {
    let id = 'pagecrypt:'
    for (const byte of new Uint8Array(salt)) {
        id += byte.toString(16).padStart(2, '0')
    }
    return id
}

function saveKey(salt, keyData) {
    try {
        const expires = Date.now() + 7 * 24 * 60 * 60 * 1000
        localStorage.setItem(storageKey(salt), JSON.stringify({ key: keyData, expires }))
    } catch (e) {
        // Storage can be unavailable (private mode, quota, disabled cookies).
        console.warn('Unable to save password', e)
    }
}

function loadKey(salt) {
    const key = storageKey(salt)
    try {
        const stored = localStorage.getItem(key)
        if (!stored) return null
        const entry = JSON.parse(stored)
        if (entry && entry.key && typeof entry.expires === 'number' && Date.now() <= entry.expires) {
            return entry.key
        }
        localStorage.removeItem(key)
        return null
    } catch {
        try {
            localStorage.removeItem(key)
        } catch {}
        return null
    }
}

function clearKey(salt) {
    try {
        localStorage.removeItem(storageKey(salt))
    } catch {}
}
