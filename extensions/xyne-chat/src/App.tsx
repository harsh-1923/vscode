/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as React from 'react';
import { Header, MessageList, MessageInput } from './components/index.js';
import { useMessages } from './hooks/index.js';
import type { Channel } from './types/index.js';

interface AppProps {
	channel: Channel;
}

const App: React.FC<AppProps> = ({ channel }) => {
	const { messages, sendMessage } = useMessages(channel.messages, channel.id);

	return (
		<>
			<Header channel={channel} />
			<MessageList messages={messages} />
			<MessageInput channelLabel={channel.label} onSendMessage={sendMessage} />
		</>
	);
};

export default App;
