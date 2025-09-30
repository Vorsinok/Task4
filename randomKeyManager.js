import crypto from 'crypto';

export default class RandomKeyManager {
    static generateKey() {
        return crypto.randomBytes(32);
    }

    static hmacSha3_256(message, key) {
        return crypto.createHmac('sha3-256', key).update(String(message)).digest('hex').toUpperCase();
    }

    static randomInt(max) {
        return crypto.randomInt(0, max);
    }
}