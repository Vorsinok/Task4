import readlineSync from 'readline-sync';
import RandomKeyManager from './randomKeyManager.js';

export default class ProvablyFairRandom {
    constructor(mortyValue, rickValue, finalValue, keyHex, range) {
        this.mortyValue = mortyValue;
        this.rickValue = rickValue;
        this.finalValue = finalValue;
        this.keyHex = keyHex;
        this.range = range; 
    }

    static runProtocol(range, hmacLabel = '') {
        if (!Number.isInteger(range) || range <= 0) throw new Error('Invalid range for provably fair generator');

        const key = RandomKeyManager.generateKey();
        const mortyValue = RandomKeyManager.randomInt(range);
        const hmac = RandomKeyManager.hmacSha3_256(mortyValue, key);
        console.log(`Morty: HMAC${hmacLabel}=${hmac}`);

        let rickValue;
        while (true) {
            const ans = readlineSync.question(`Morty: Rick, enter your number [0,${range}) so you don't whine later that I cheated, alright?\nRick: `).trim();
            if (ans === '') continue;
            const parsed = parseInt(ans, 10);
            if (!Number.isNaN(parsed) && parsed >= 0 && parsed < range) {
                rickValue = parsed;
                break;
            }
            console.log(`Morty: Value must be integer in [0,${range}) — try again.`);
        }

        const finalValue = (mortyValue + rickValue) % range;
        return new ProvablyFairRandom(mortyValue, rickValue, finalValue, key.toString('hex').toUpperCase(), range);
    }

    showDetails(label) {
        const ordinal = label === '1' ? '1st' : label === '2' ? '2nd' : `${label}th`;
        console.log(`Morty: Aww man, my ${ordinal} random value is ${this.mortyValue}.`);
        console.log(`Morty: KEY${label}=${this.keyHex}`);
        console.log(`Morty: So the ${ordinal} fair number is (${this.rickValue} + ${this.mortyValue}) % ${this.range} = ${this.finalValue}.`);
    }
}