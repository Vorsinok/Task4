export default class StatsManager {
    constructor() {
        this.rounds = 0;
        this.roundsSwitched = 0;
        this.roundsStayed = 0;
        this.winsSwitched = 0;
        this.winsStayed = 0;
    }

    recordOutcome(switched, won) {
        this.rounds++;
        if (switched) {
            this.roundsSwitched++;
            if (won) this.winsSwitched++;
        } else {
            this.roundsStayed++;
            if (won) this.winsStayed++;
        }
    }

    getEstimate(switched) {
        if (switched) {
            if (this.roundsSwitched === 0) return '?';
            return (this.winsSwitched / this.roundsSwitched).toFixed(3);
        } else {
            if (this.roundsStayed === 0) return '?';
            return (this.winsStayed / this.roundsStayed).toFixed(3);
        }
    }

    getSummary() {
        return {
            roundsSwitched: this.roundsSwitched,
            roundsStayed: this.roundsStayed,
            winsSwitched: this.winsSwitched,
            winsStayed: this.winsStayed,
            estSwitched: this.getEstimate(true),
            estStayed: this.getEstimate(false)
        };
    }
}