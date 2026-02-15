/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as React from 'react';
import type { ChannelStatus, ChannelPriority } from '../../types/index.js';

interface StatusBadgeProps {
	status: ChannelStatus;
}

interface PriorityBadgeProps {
	priority: ChannelPriority;
}

function getStatusClass(status: ChannelStatus): string {
	const classes: Record<ChannelStatus, string> = {
		'Resolved': 'badge-resolved',
		'Planning': 'badge-planning',
		'Active': 'badge-active',
		'In Progress': 'badge-progress'
	};
	return classes[status] || 'badge-progress';
}

function getPriorityClass(priority: ChannelPriority): string {
	const classes: Record<ChannelPriority, string> = {
		'Critical': 'badge-critical',
		'High': 'badge-priority',
		'Medium': 'badge-medium',
		'Low': 'badge-medium'
	};
	return classes[priority] || 'badge-medium';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => (
	<span className={`badge ${getStatusClass(status)}`}>{status}</span>
);

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => (
	<span className={`badge ${getPriorityClass(priority)}`}>{priority}</span>
);
