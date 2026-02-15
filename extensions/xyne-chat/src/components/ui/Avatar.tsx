/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as React from 'react';

interface AvatarProps {
	name: string;
	color: string;
}

function getInitials(name: string): string {
	return name
		.split(' ')
		.map(word => word[0])
		.join('')
		.toUpperCase()
		.slice(0, 2);
}

export const Avatar: React.FC<AvatarProps> = ({ name, color }) => (
	<div className="msg-avatar" style={{ background: color }}>
		{getInitials(name)}
	</div>
);
