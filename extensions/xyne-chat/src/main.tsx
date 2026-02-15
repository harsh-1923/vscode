/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './styles/index.css';

const container = document.getElementById('root');
if (container && window.__INITIAL_STATE__) {
	const { channel } = window.__INITIAL_STATE__;
	const root = createRoot(container);
	root.render(
		<React.StrictMode>
			<App channel={channel} />
		</React.StrictMode>
	);
}
