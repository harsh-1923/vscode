/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as vscode from 'vscode';
import { getAllChannels } from '../services/index.js';

export interface ChannelTreeItem {
	channelId: string;
	label: string;
	description: string;
}

export class ChannelsTreeDataProvider implements vscode.TreeDataProvider<ChannelTreeItem> {
	private readonly _onDidChangeTreeData = new vscode.EventEmitter<ChannelTreeItem | undefined | null | void>();
	readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

	refresh(): void {
		this._onDidChangeTreeData.fire();
	}

	getChildren(): ChannelTreeItem[] {
		return getAllChannels().map(channel => ({
			channelId: channel.id,
			label: channel.label,
			description: channel.description
		}));
	}

	getTreeItem(element: ChannelTreeItem): vscode.TreeItem {
		const item = new vscode.TreeItem(`# ${element.label}`, vscode.TreeItemCollapsibleState.None);
		item.id = element.channelId;
		item.description = element.description;
		item.iconPath = new vscode.ThemeIcon('comment-discussion');
		item.contextValue = 'channel';
		return item;
	}
}
