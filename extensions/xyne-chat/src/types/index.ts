/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

/**
 * Represents a message within a channel
 */
export interface ChannelMessage {
	id: string;
	sender: string;
	time: string;
	text: string;
	color: string;
}

/**
 * Channel status types
 */
export type ChannelStatus = 'In Progress' | 'Active' | 'Planning' | 'Resolved';

/**
 * Channel priority levels
 */
export type ChannelPriority = 'Critical' | 'High' | 'Medium' | 'Low';

/**
 * Represents a chat channel
 */
export interface Channel {
	id: string;
	label: string;
	description: string;
	status: ChannelStatus;
	priority: ChannelPriority;
	date: string;
	messages: ChannelMessage[];
}

/**
 * Messages sent from webview to extension
 */
export type WebviewToExtensionMessage =
	| { type: 'sendMessage'; text: string }
	| { type: 'ready' };

/**
 * Messages sent from extension to webview
 */
export type ExtensionToWebviewMessage =
	| { type: 'addResponse'; text: string; sender?: string; color?: string }
	| { type: 'updateChannel'; channel: Channel };

/**
 * VS Code API interface for webview
 */
export interface VSCodeApi {
	postMessage(message: WebviewToExtensionMessage): void;
	getState<T>(): T | undefined;
	setState<T>(state: T): T;
}

declare global {
	function acquireVsCodeApi(): VSCodeApi;
	interface Window {
		__INITIAL_STATE__: {
			channel: Channel;
		};
	}
}
