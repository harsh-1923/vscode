/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as React from 'react';
import { Message } from './Message.js';
import type { ChannelMessage } from '../types/index.js';

interface MessageListProps {
	messages: ChannelMessage[];
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
	const containerRef = React.useRef<HTMLDivElement>(null);

	React.useEffect(() => {
		if (containerRef.current) {
			containerRef.current.scrollTop = containerRef.current.scrollHeight;
		}
	}, [messages]);

	return (
		<div className='messages' ref={containerRef}>
			{messages.map((msg) => (
				<Message key={msg.id} message={msg} />
			))}
		</div>
	);
};
