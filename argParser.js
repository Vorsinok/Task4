export default class ArgParser {
    constructor(argv) {
        const args = argv.slice(2).map(arg => arg.trim());
        if (args.length < 2 || args.length > 3) {
            throw new Error('Invalid number of arguments. Need: boxes [className] or boxes path className. Example: node index.js 3 ClassicMorty or node index.js 3 ./custom/morty.js CustomMorty');
        }

        const numBoxes = parseInt(args[0], 10);
        if (Number.isNaN(numBoxes) || numBoxes <= 2) {
            throw new Error(`Invalid box count: "${args[0]}". Must be integer > 2. Example: node index.js 3 ClassicMorty or node index.js 3 ./custom/morty.js CustomMorty`);
        }

        this.boxes = numBoxes;

        if (args.length === 2) {
            this.mortyClass = args[1];
            this.mortyPath = null;
        } else {
            this.mortyPath = args[1];
            this.mortyClass = args[2];
            if (!this.mortyClass) {
                throw new Error('Missing Morty class name. Example: node index.js 3 ./custom/morty.js CustomMorty or node index.js 3 ClassicMorty');
            }
        }
    }
}