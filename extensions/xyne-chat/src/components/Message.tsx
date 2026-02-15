/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as React from 'react';
import { Avatar } from './ui/index.js';
import type { ChannelMessage } from '../types/index.js';

interface MessageProps {
	message: ChannelMessage;
}

export const Message: React.FC<MessageProps> = ({ message }) => (
	<div className='msg'>
		<Avatar name={message.sender} color={message.color} />
		<div className='msg-body'>
			<div className='msg-header'>
				<span className='msg-name'>{message.sender}</span>
				<span className='msg-time'>{message.time}</span>
			</div>
			<div
				className='msg-text'
				dangerouslySetInnerHTML={{ __html: message.text }}
			/>
		</div>
	</div>
);
