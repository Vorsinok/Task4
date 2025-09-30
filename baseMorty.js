export default class BaseMorty {
    constructor(numBoxes) {
        if (!Number.isInteger(numBoxes) || numBoxes <= 2) {
            throw new Error('Invalid numBoxes');
        }
        this.numBoxes = numBoxes;
    }
    chooseBoxesToRemove(selectedBox, boxes, pfHelper) {
        throw new Error('Must implement chooseBoxesToRemove');
    }

    calculateWinProbability(switching) {
        throw new Error('Must implement calculateWinProbability');
    }

    getRemark() {
        return ''; 
    }
}