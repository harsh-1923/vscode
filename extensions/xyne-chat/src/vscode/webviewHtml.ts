/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as vscode from 'vscode';
import type { Channel } from '../types/index.js';
import { generateUuid, escapeAttribute } from './util.js';

export function getWebviewHtml(channel: Channel, webview: vscode.Webview, extensionUri: vscode.Uri): string {
	const nonce = generateUuid();
	const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, 'out', 'webview', 'main.js'));
	const styleUri = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, 'out', 'webview', 'main.css'));
	const cspSource = webview.cspSource;

	// Safely embed channel JSON: escape </script> to prevent breaking out of the script block
	const initialStateJson = JSON.stringify({ channel })
		.replace(/<\/(script)/gi, '<\\/$1');

	return /* html */`<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${nonce}'; style-src ${cspSource} 'unsafe-inline';">
	<title># ${escapeAttribute(channel.label)}</title>
	<link rel="stylesheet" href="${escapeAttribute(styleUri.toString())}">
</head>
<body>
	<div id="root"></div>
	<script nonce="${nonce}">
		window.__INITIAL_STATE__ = ${initialStateJson};
	</script>
	<script nonce="${nonce}" src="${escapeAttribute(scriptUri.toString())}"></script>
</body>
</html>`;
}
