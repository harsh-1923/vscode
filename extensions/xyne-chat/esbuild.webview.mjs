/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as esbuild from 'esbuild';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isWatch = process.argv.includes('--watch');
const isProduction = process.argv.includes('--production');

/** @type {esbuild.BuildOptions} */
const buildOptions = {
	entryPoints: [path.join(__dirname, 'src/main.tsx')],
	bundle: true,
	outfile: path.join(__dirname, 'out/webview/main.js'),
	format: 'iife',
	platform: 'browser',
	target: 'es2020',
	minify: isProduction,
	sourcemap: !isProduction,
	loader: {
		'.tsx': 'tsx',
		'.ts': 'ts',
		'.css': 'css',
	},
	jsx: 'automatic',
	jsxImportSource: 'react',
	logLevel: 'info',
};

async function build() {
	try {
		if (isWatch) {
			const ctx = await esbuild.context(buildOptions);
			await ctx.watch();
			console.log('Watching for changes...');
		} else {
			await esbuild.build(buildOptions);
			console.log('Build completed successfully');
		}
	} catch (error) {
		console.error('Build failed:', error);
		process.exit(1);
	}
}

build();
