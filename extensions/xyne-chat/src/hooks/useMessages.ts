/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as React from 'react';
import type { ChannelMessage, ExtensionToWebviewMessage } from '../types/index.js';
import { useVSCodeApi } from './useVSCodeApi.js';

function getCurrentTime(): string {
	const now = new Date();
	return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
}

function escapeHtml(text: string): string {
	const div = document.createElement('div');
	div.textContent = text;
	return div.innerHTML;
}

export function useMessages(initialMessages: ChannelMessage[], channelId: string) {
	const vscode = useVSCodeApi();
	const [messages, setMessages] = React.useState<ChannelMessage[]>(initialMessages);

	React.useEffect(() => {
		vscode.setState({ channelId });
	}, [vscode, channelId]);

	React.useEffect(() => {
		const handleMessage = (event: MessageEvent<ExtensionToWebviewMessage>) => {
			const message = event.data;
			if (message.type === 'addResponse') {
				const newMessage: ChannelMessage = {
					id: `msg_${Date.now()}`,
					sender: message.sender || 'Xyne',
					time: getCurrentTime(),
					text: escapeHtml(message.text),
					color: message.color || '#10b981'
				};
				setMessages(prev => [...prev, newMessage]);
			}
		};

		window.addEventListener('message', handleMessage);
		return () => window.removeEventListener('message', handleMessage);
	}, []);

	const sendMessage = React.useCallback((text: string) => {
		const userMessage: ChannelMessage = {
			id: `msg_${Date.now()}`,
			sender: 'You',
			time: getCurrentTime(),
			text: escapeHtml(text),
			color: '#3b82f6'
		};
		setMessages(prev => [...prev, userMessage]);
		vscode.postMessage({ type: 'sendMessage', text });
	}, [vscode]);

	return { messages, sendMessage };
}
