/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as React from 'react';
import type { VSCodeApi } from '../types/index.js';

let vscodeApi: VSCodeApi | undefined;

function getVSCodeApi(): VSCodeApi {
	if (!vscodeApi) {
		vscodeApi = acquireVsCodeApi();
	}
	return vscodeApi;
}

export function useVSCodeApi(): VSCodeApi {
	return React.useMemo(() => getVSCodeApi(), []);
}
