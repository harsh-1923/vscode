/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as vscode from 'vscode';
import { ChannelsTreeDataProvider, ChatPanelManager, PANEL_VIEW_TYPE } from './vscode/index.js';

export function activate(context: vscode.ExtensionContext): void {
	// Initialize panel manager
	const panelManager = new ChatPanelManager(context.extensionUri);
	context.subscriptions.push(panelManager);

	// Activity bar: Channels tree view
	const channelsProvider = new ChannelsTreeDataProvider();
	const channelsTreeView = vscode.window.createTreeView('xyne-chat.channels', {
		treeDataProvider: channelsProvider
	});
	context.subscriptions.push(channelsTreeView);

	// Handle tree view selection
	channelsTreeView.onDidChangeSelection(e => {
		const item = e.selection[0];
		if (item) {
			panelManager.show(item.channelId);
		}
	});

	// Restore panels on reload
	context.subscriptions.push(
		vscode.window.registerWebviewPanelSerializer(PANEL_VIEW_TYPE, {
			deserializeWebviewPanel: async (panel: vscode.WebviewPanel, state: { channelId?: string }) => {
				const channelId = state?.channelId;
				if (channelId) {
					panelManager.restore(panel, channelId);
				}
			}
		})
	);

	// Register commands
	context.subscriptions.push(
		vscode.commands.registerCommand('xyne-chat.openPicker', () => panelManager.openPicker()),
		vscode.commands.registerCommand('xyne-chat.open', () => panelManager.openPicker())
	);
}
