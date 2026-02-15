/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import type { Channel } from '../types/index.js';
import { CHANNELS } from './channelData.js';

export function getAllChannels(): Channel[] {
	return CHANNELS;
}

export function getChannelById(id: string): Channel | undefined {
	return CHANNELS.find(c => c.id === id);
}
