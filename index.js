import ArgParser from './argParser.js';
import MortyLoader from './mortyLoader.js';
import Game from './game.js';

export default async function main() {
    try {
        const parser = new ArgParser(process.argv);
        const morty = await MortyLoader.load(parser.mortyClass, parser.mortyPath, parser.boxes);
        const game = new Game(parser.boxes, morty);
        await game.start();
    } catch (err) {
        console.error(`Morty: Oh geez, Rick... ${err.message}\nExample: node index.js 3 ClassicMorty or node index.js 3 ./custom/morty.js CustomMorty`);
        process.exit(1);
    }
}

main();