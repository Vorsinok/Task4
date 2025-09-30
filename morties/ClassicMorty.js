import BaseMorty from '../baseMorty.js';
import calculateWinProbability from '../winProbabilityCalculator.js';

export default class ClassicMorty extends BaseMorty {
    constructor(numBoxes) {
        super(numBoxes);
    }

    chooseBoxesToRemove(selectedBox, boxes, pfHelper) {
        const N = this.numBoxes;
        const pf2 = pfHelper.run(N - 1, '2');
        const portal = boxes.find(b => b.hasPortalGun).index;
        let pretendIndex = pf2.finalValue;

        if (selectedBox !== portal) {
            const keep = new Set([selectedBox, portal]);
            return { removed: boxes.map(b => b.index).filter(i => !keep.has(i)), pretendIndex };
        }
        const others = boxes.map(b => b.index).filter(i => i !== selectedBox);
        const otherToKeep = others[pf2.finalValue % others.length];
        const keep = new Set([selectedBox, otherToKeep]);
        return { removed: boxes.map(b => b.index).filter(i => !keep.has(i)), pretendIndex };
    }

    calculateWinProbability(switching) {
        return calculateWinProbability(this.numBoxes, switching);
    }
}