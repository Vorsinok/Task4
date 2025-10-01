import readlineSync from 'readline-sync';
import ProvablyFairRandom from './provablyFairRandom.js';
import StatsManager from './statsManager.js';
import AsciiTable from 'ascii-table';

export default class Game {
    constructor(numBoxes, morty) {
        this.numBoxes = numBoxes;
        this.stats = new StatsManager();
        this.morty = morty;
        this.pfInstances = [];
    }

    prepareBoxes(portalIndex) {
        return Array.from({ length: this.numBoxes }, (_, i) => ({
            index: i,
            hasPortalGun: i === portalIndex
        }));
    }

    playRound() {
        console.log(`Morty: Oh geez, Rick, I'm gonna hide your portal gun in one of the ${this.numBoxes} boxes, okay?`);
        const pf1 = ProvablyFairRandom.runProtocol(this.numBoxes, '1');
        this.pfInstances.push(pf1);
        const portalIndex = pf1.finalValue;
        const boxes = this.prepareBoxes(portalIndex);

        let initialGuess;
        while (true) {
            const ans = readlineSync.question(`Morty: Okay, okay, I hid the gun. What's your guess [0,${this.numBoxes})?\nRick: `).trim();
            const parsed = parseInt(ans, 10);
            if (!Number.isNaN(parsed) && parsed >= 0 && parsed < this.numBoxes) {
                initialGuess = parsed;
                break;
            }
            console.log(`Morty: Value must be integer in [0,${this.numBoxes}) — try again.`);
        }

        const pfHelper = {
            run: (range, label) => {
                const pf = ProvablyFairRandom.runProtocol(range, label);
                this.pfInstances.push(pf);
                return pf;
            }
        };

        const { removed } = this.morty.chooseBoxesToRemove(initialGuess, boxes, pfHelper);
        const removedSet = new Set(removed);
        const remaining = boxes.filter(b => !removedSet.has(b.index)).map(b => b.index);
        console.log(`Morty: I'm keeping the box you chose, I mean ${initialGuess}, and the box ${remaining.find(i => i !== initialGuess)}.`);

        let switchChoice;
        while (true) {
            const ans = readlineSync.question(`Morty: You can switch your box (enter 0), or, you know, stick with it (enter 1).\nRick: `);
            if (ans === '0' || ans === '1') {
                switchChoice = ans === '0';
                break;
            }
            console.log('Morty: Enter 0 (switch) or 1 (stay).');
        }

        const finalChosenIndex = switchChoice ? remaining.find(i => i !== initialGuess) : initialGuess;

        console.log(`Morty: Your portal gun is in the box ${portalIndex}.`);

        const won = finalChosenIndex === portalIndex;
        if (won) {
            console.log(`Morty: Aww man, you won, Rick.`);
        } else {
            console.log(`Morty: Aww man, you lost, Rick. Now we gotta go on one of *my* adventures!`);
        }

        this.stats.recordOutcome(switchChoice, won);

        this.pfInstances.forEach((pf, i) => pf.showDetails(i === 0 ? '1' : '2'));

        let playAgain = false;
        while (true) {
            const ans = readlineSync.question('Morty: D-do you wanna play another round (y/n)?\nRick: ').trim();
            if (!ans) continue;
            const low = ans.toLowerCase();
            if (low === 'y' || low === 'n') {
                playAgain = low === 'y';
                break;
            }
            console.log('Morty: Enter y or n.');
        }

        this.pfInstances = [];
        return playAgain;
    }

    start() {
        console.log('Morty: Starting game. Type carefully, Rick.');
        let again = true;
        while (again) {
            try {
                again = this.playRound();
                if (!again) {
                    console.log('Morty: Okay… uh, bye!');
                    this.printSummary();
                    break;
                }
                let newBoxes;
                while (true) {
                    const ans = readlineSync.question('Morty: Want to change number of boxes? Enter new number (>2) or press Enter to keep current.\nRick: ').trim();
                    if (!ans) break;
                    const parsed = parseInt(ans, 10);
                    if (Number.isInteger(parsed) && parsed > 2) {
                        newBoxes = parsed;
                        break;
                    }
                    console.log('Morty: Must be integer > 2 — try again or press Enter.');
                }
                if (newBoxes) {
                    this.numBoxes = newBoxes;
                    this.morty = new this.morty.constructor(this.numBoxes);
                }
            } catch (err) {
                console.error(`Morty: Oops, Rick... ${err.message}. Try again later?`);
                break;
            }
        }
    }

    printSummary() {
        const s = this.stats.getSummary();
        const exactSwitch = this.morty.calculateWinProbability(true);
        const exactStay = this.morty.calculateWinProbability(false);

        const table = new AsciiTable('GAME STATS');
        table.setHeading('Game results', 'Rick switched', 'Rick stayed');
        table.addRow('Rounds', s.roundsSwitched, s.roundsStayed);
        table.addRow('Wins', s.winsSwitched, s.winsStayed);
        table.addRow('P (estimate)', s.estSwitched, s.estStayed);
        table.addRow('P (exact)', exactSwitch.toFixed(3), exactStay.toFixed(3));

        console.log(table.toString());
    }
}