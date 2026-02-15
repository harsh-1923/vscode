/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as React from 'react';
import { SendIcon } from './ui/index.js';

interface MessageInputProps {
	channelLabel: string;
	onSendMessage: (text: string) => void;
}

export const MessageInput: React.FC<MessageInputProps> = ({ channelLabel, onSendMessage }) => {
	const [message, setMessage] = React.useState('');
	const textareaRef = React.useRef<HTMLTextAreaElement>(null);

	const handleSend = React.useCallback(() => {
		const text = message.trim();
		if (!text) {
			return;
		}

		onSendMessage(text);
		setMessage('');
		if (textareaRef.current) {
			textareaRef.current.style.height = 'auto';
		}
	}, [message, onSendMessage]);

	const handleKeyDown = React.useCallback((e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			handleSend();
		}
	}, [handleSend]);

	const handleInput = React.useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
		setMessage(e.target.value);
		const textarea = e.target;
		textarea.style.height = 'auto';
		textarea.style.height = `${Math.min(textarea.scrollHeight, 140)}px`;
	}, []);

	return (
		<div className='input-area'>
			<div className='input-placeholder-label'>Message {channelLabel}...</div>
			<div className='input-box'>
				<div className='input-actions'>
					<button title='Attach'>+</button>
					<button title='Emoji'>&#x263A;</button>
				</div>
				<textarea
					ref={textareaRef}
					className='message-input'
					placeholder='Type a message...'
					rows={1}
					value={message}
					onChange={handleInput}
					onKeyDown={handleKeyDown}
				/>
				<button
					className={`send-btn ${message.trim() ? 'active' : ''}`}
					onClick={handleSend}
					title='Send'
				>
					<SendIcon />
				</button>
			</div>
		</div>
	);
};
