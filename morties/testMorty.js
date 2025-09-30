import BaseMorty from '../baseMorty.js';

export default class scaryMorty extends BaseMorty {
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
        const N = this.numBoxes;
        return switching ? (N - 1) / N : 1 / N;
    }
}