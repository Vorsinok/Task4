import BaseMorty from '../baseMorty.js';
import WinProbabilityCalculator from '../winProbabilityCalculator.js';

export default class ClassicMorty extends BaseMorty {
    constructor(numBoxes) {
        super(numBoxes);
    }

    chooseBoxesToRemove(selectedBox, boxes, pfHelper) {
        console.log("Morty: Let’s, uh, generate another value now, I mean, to select a box to keep in the game.");
        const N = this.numBoxes;
        const pf2 = pfHelper.run(N - 1, '2');
        const portal = boxes.find(b => b.hasPortalGun).index;

        if (selectedBox !== portal) {
            const keep = new Set([selectedBox, portal]);
            return { removed: boxes.map(b => b.index).filter(i => !keep.has(i)) };
        }
        const others = boxes.map(b => b.index).filter(i => i !== selectedBox);
        const otherToKeep = others[pf2.finalValue % others.length];
        const keep = new Set([selectedBox, otherToKeep]);
        return { removed: boxes.map(b => b.index).filter(i => !keep.has(i)) };
    }

    calculateWinProbability(switching) {
        return WinProbabilityCalculator.calculate(this.numBoxes, switching);
    }
}