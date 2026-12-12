// Removes what installing and building created. Keeps your files and server/.env.
import { rmSync } from 'node:fs';

const targets = ['node_modules', 'server/node_modules', 'client/node_modules', 'client/dist'];

for (const target of targets) {
	rmSync(new URL(`../${target}`, import.meta.url), { recursive: true, force: true });
	console.log(`removed ${target}`);
}
