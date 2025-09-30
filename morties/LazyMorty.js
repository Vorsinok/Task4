import BaseMorty from '../baseMorty.js';
import calculateWinProbability from '../winProbabilityCalculator.js';

export default class LazyMorty extends BaseMorty {
    constructor(numBoxes) {
        super(numBoxes);
    }

    chooseBoxesToRemove(selectedBox, boxes, pfHelper) {
        const portalIndex = boxes.find(b => b.hasPortalGun).index;
        const keep = new Set([selectedBox, portalIndex]);
        let removable = boxes.map(b => b.index).filter(i => !keep.has(i));
        removable = removable.sort((a, b) => a - b);
        return { removed: removable.slice(0, this.numBoxes - 2), pretendIndex: null };
    }

    calculateWinProbability(switching) {
        return calculateWinProbability(this.numBoxes, switching);
    }
}