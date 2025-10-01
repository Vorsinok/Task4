export default class WinProbabilityCalculator {
    static calculate(numBoxes, switching) {
        const N = numBoxes;
        return switching ? (N - 1) / N : 1 / N;
    }
}