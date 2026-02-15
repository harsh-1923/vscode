/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

export function generateUuid(): string {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID();
	}
	const _data = new Uint8Array(16);
	const _hex: string[] = [];
	for (let i = 0; i < 256; i++) {
		_hex.push(i.toString(16).padStart(2, '0'));
	}
	crypto.getRandomValues(_data);
	_data[6] = (_data[6] & 0x0f) | 0x40;
	_data[8] = (_data[8] & 0x3f) | 0x80;
	let i = 0;
	return _hex[_data[i++]]! + _hex[_data[i++]]! + _hex[_data[i++]]! + _hex[_data[i++]]! + '-' +
		_hex[_data[i++]]! + _hex[_data[i++]]! + '-' + _hex[_data[i++]]! + _hex[_data[i++]]! + '-' +
		_hex[_data[i++]]! + _hex[_data[i++]]! + '-' + _hex[_data[i++]]! + _hex[_data[i++]]! +
		_hex[_data[i++]]! + _hex[_data[i++]]! + _hex[_data[i++]]! + _hex[_data[i++]]!;
}

export function escapeAttribute(value: string): string {
	return value.replace(/"/g, '&quot;');
}
