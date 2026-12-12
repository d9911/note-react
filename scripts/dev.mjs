// Runs server and client together without any dependencies in the root.
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const windows = process.platform === 'win32';
let stopping = false;

const children = ['server', 'client'].map((name) => spawn('npm run dev', {
	cwd: fileURLToPath(new URL(`../${name}/`, import.meta.url)),
	stdio: 'inherit',
	shell: true,
	detached: !windows, // own process group, so the whole tree can be stopped
}));

// If one part stops (or on Ctrl+C), stop the other one too
function stop(code) {
	if (stopping) return;
	stopping = true;
	for (const { pid } of children) {
		try {
			if (windows) spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], { stdio: 'ignore' });
			else process.kill(-pid, 'SIGTERM');
		} catch {
			// already stopped
		}
	}
	process.exitCode = code;
}

children.forEach((child) => child.on('exit', (code) => stop(code ?? 0)));
process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
