/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as React from 'react';
import { StatusBadge, PriorityBadge } from './ui/index.js';
import type { Channel } from '../types/index.js';

interface HeaderProps {
	channel: Channel;
}

export const Header: React.FC<HeaderProps> = ({ channel }) => (
	<div className='header'>
		<span className='header-hash'>#</span>
		<span className='header-channel'>{channel.label}</span>
		<span className='header-topic'>{channel.description}</span>
		<StatusBadge status={channel.status} />
		<PriorityBadge priority={channel.priority} />
		<span className='badge-date'>{channel.date}</span>
	</div>
);
