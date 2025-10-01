import url from 'url';
import path from 'path';
import fs from 'fs';

export default class MortyLoader {
    static async load(className, filePath, numBoxes) {
        let fullPath;
        if (filePath) {
            fullPath = path.resolve(filePath);
            if (!fs.existsSync(fullPath)) {
                throw new Error(`Morty class file not found at: ${fullPath}. Example: node index.js 3 ./custom/morty.js CustomMorty`);
            }
        } else {
            const __filename = url.fileURLToPath(import.meta.url);
            const __dirname = path.dirname(__filename);
            fullPath = path.join(__dirname, 'morties', `${className}.js`);
            if (!fs.existsSync(fullPath)) {
                throw new Error(`Morty class file not found in ./morties/: ${fullPath}. Example: node index.js 3 ClassicMorty`);
            }
        }

        const module = await import(`file://${fullPath}`);
        if (!module.default) {
            throw new Error(`Morty class ${className} does not have a default export in ${fullPath}. Example: node index.js 3 ${filePath || './morties/ClassicMorty.js'} ${className}`);
        }

        return new module.default(numBoxes);
    }
}