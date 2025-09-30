export default function calculateWinProbability(numBoxes, switching) {
    const N = numBoxes;
    return switching ? (N - 1) / N : 1 / N;
}