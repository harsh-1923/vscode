/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as vscode from 'vscode';
import type { Channel } from '../types/index.js';
import { getAllChannels, getChannelById } from '../services/index.js';
import { getWebviewHtml } from './webviewHtml.js';

export const PANEL_VIEW_TYPE = 'xyne-chat.chatPanel';

interface WebviewMessage {
	type: string;
	text?: string;
}

export class ChatPanelManager implements vscode.Disposable {
	private readonly _panels = new Map<string, vscode.WebviewPanel>();
	private readonly _disposables: vscode.Disposable[] = [];

	constructor(private readonly _extensionUri: vscode.Uri) {}

	show(channelId: string): void {
		const existing = this._panels.get(channelId);
		if (existing) {
			existing.reveal(vscode.ViewColumn.Active);
			return;
		}
		this._createPanel(channelId);
	}

	restore(panel: vscode.WebviewPanel, channelId: string): void {
		this._panels.set(channelId, panel);
		const channel = getChannelById(channelId);
		if (channel) {
			this._setupPanel(panel, channel);
		}
	}

	async openPicker(): Promise<void> {
		const channels = getAllChannels();
		const items = channels.map(ch => ({
			label: `# ${ch.label}`,
			description: ch.status,
			detail: ch.description,
			channelId: ch.id
		}));

		const picked = await vscode.window.showQuickPick(items, {
			placeHolder: 'Select a channel or thread to open',
			matchOnDescription: true,
			matchOnDetail: true
		});

		if (picked) {
			this.show(picked.channelId);
		}
	}

	private _createPanel(channelId: string): void {
		const channel = getChannelById(channelId);
		if (!channel) {
			return;
		}

		const panel = vscode.window.createWebviewPanel(
			PANEL_VIEW_TYPE,
			`# ${channel.label}`,
			vscode.ViewColumn.Active,
			{
				enableScripts: true,
				retainContextWhenHidden: true,
				localResourceRoots: [this._extensionUri]
			}
		);

		this._panels.set(channelId, panel);
		this._setupPanel(panel, channel);
	}

	private _setupPanel(panel: vscode.WebviewPanel, channel: Channel): void {
		panel.webview.html = getWebviewHtml(channel, panel.webview, this._extensionUri);

		panel.webview.onDidReceiveMessage(
			(message: WebviewMessage) => this._handleMessage(panel, message),
			undefined,
			this._disposables
		);

		panel.onDidDispose(() => {
			this._panels.delete(channel.id);
		}, undefined, this._disposables);
	}

	private _handleMessage(panel: vscode.WebviewPanel, message: WebviewMessage): void {
		if (message.type === 'sendMessage' && message.text) {
			panel.webview.postMessage({
				type: 'addResponse',
				text: `You said: ${message.text}`
			});
		}
	}

	dispose(): void {
		for (const panel of this._panels.values()) {
			panel.dispose();
		}
		this._panels.clear();
		for (const disposable of this._disposables) {
			disposable.dispose();
		}
	}
}
