function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function generateShortId(length = 8) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function generateNanoId(size = 21) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    let id = '';
    const bytes = crypto.getRandomValues(new Uint8Array(size));
    for (let i = 0; i < size; i++) {
        id += chars[bytes[i] & 63];
    }
    return id;
}

class UUIDGenerator {
    constructor() {
        this.counter = 0;
        this.lastTimestamp = 0;
    }

    next() {
        return generateUUID();
    }

    short() {
        return generateShortId();
    }

    nano() {
        return generateNanoId();
    }

    basedOnTime() {
        const timestamp = Date.now();
        const random = Math.random().toString(36).substring(2, 10);
        return `${timestamp.toString(36)}-${random}`;
    }

    sequential() {
        const timestamp = Date.now();
        if (timestamp === this.lastTimestamp) {
            this.counter++;
        } else {
            this.counter = 0;
            this.lastTimestamp = timestamp;
        }
        return `${timestamp}-${this.counter.toString(36)}`;
    }
}

export { generateUUID, generateShortId, generateNanoId, UUIDGenerator };
export default UUIDGenerator;