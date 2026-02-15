/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as vscode from 'vscode';

const PANEL_VIEW_TYPE = 'xyne-chat.chatPanel';

// Channel data model

interface ChannelMessage {
	sender: string;
	time: string;
	text: string;
	color: string;
}

interface Channel {
	id: string;
	label: string;
	description: string;
	status: string;
	priority: string;
	date: string;
	messages: ChannelMessage[];
}

const CHANNELS: Channel[] = [
	{
		id: 'hsbc-acquiring',
		label: 'hsbc-acquiring',
		description: 'HSBC bank integration and acquiring pipeline',
		status: 'In Progress',
		priority: 'High',
		date: 'Feb 14',
		messages: [
			{ sender: 'Rahul S', time: '14:01', text: 'Let\'s quickly collate a list of pending items and add to this space <span class="mention">@Pallab</span> <span class="mention">@Shakthi</span> can you please take a look?', color: '#6366f1' },
			{ sender: 'Malav Shah', time: '14:05', text: 'The document defines 172.16.0.0/22 as the OpenStack management network. Can you clarify how L2 connectivity for this subnet is ensured across all nodes, given that the NICs are connected to Arista switch ports with pre-existing trunk configurations?', color: '#8b5cf6' },
			{ sender: 'Ishan Sharma', time: '19:22', text: 'Who is our poc for brazil integration? <span class="mention">@Matthew</span> ?', color: '#06b6d4' },
			{ sender: 'Sashi Kumar', time: '20:10', text: 'Ah ok got it! Let\'s prioritize this for sprint 3. I think we can make it work with the current timeline. I\'ll reach out to the team to confirm.', color: '#f59e0b' },
			{ sender: 'Neha', time: '20:21', text: 'For the AWS Connect, for now we are thinking this flow &mdash; VPN Site To Site will make the network behaves as one, AWS network, next hop for a subnet will be VPN Tunnel and for the Fortinet FW (On prem tunnel endpoint), the next hop will be IPs advertised by OpenStack as the external network IPs.', color: '#ec4899' },
			{ sender: 'Malav Shah', time: '20:40', text: 'Scott from HSBC reached out yesterday asking about the progress of bank integration.<br><span class="mention">@here</span> can someone share updates on where we are with this?', color: '#8b5cf6' },
		]
	},
	{
		id: 'platform-infra',
		label: 'platform-infra',
		description: 'Infrastructure and platform engineering',
		status: 'Active',
		priority: 'Medium',
		date: 'Feb 13',
		messages: [
			{ sender: 'Arjun Mehta', time: '09:15', text: 'The new k8s cluster is up and running. All pods healthy across 3 availability zones.', color: '#10b981' },
			{ sender: 'Priya Patel', time: '09:30', text: 'Great! Did we configure the auto-scaler with the updated limits? Last time it maxed out at 12 nodes.', color: '#f59e0b' },
			{ sender: 'Arjun Mehta', time: '09:45', text: 'Yes, updated to 24 nodes max. Also added PDB for the stateful services so they don\'t get evicted during scale-down.', color: '#10b981' },
			{ sender: 'Dev Sharma', time: '10:20', text: 'Can we get Prometheus + Grafana dashboards set up for the new cluster? <span class="mention">@Arjun Mehta</span> do you have the service account ready?', color: '#6366f1' },
			{ sender: 'Arjun Mehta', time: '10:35', text: 'SA is ready. I\'ll share the kubeconfig with monitoring namespace access. <span class="mention">@Dev Sharma</span> check your DMs.', color: '#10b981' },
		]
	},
	{
		id: 'aws-migration',
		label: 'aws-migration',
		description: 'AWS cloud migration project',
		status: 'Planning',
		priority: 'High',
		date: 'Feb 12',
		messages: [
			{ sender: 'Neha', time: '11:00', text: 'For AWS Connect, the proposed network flow involves a VPN Site-to-Site connection, effectively integrating the on-premises network with the AWS cloud as a single, cohesive unit.', color: '#ec4899' },
			{ sender: 'Vikram Roy', time: '11:20', text: 'What about the latency requirements? The trading engine needs sub-5ms round trips to the matching engine.', color: '#ef4444' },
			{ sender: 'Neha', time: '11:45', text: 'Direct Connect would be better for that. VPN is fine for the Kafka replication and batch workloads, but anything latency-sensitive should go through DX.', color: '#ec4899' },
			{ sender: 'Sashi Kumar', time: '12:10', text: 'Agreed. Let\'s split the migration into two phases: Phase 1 for batch + async, Phase 2 for real-time once DX is provisioned.', color: '#f59e0b' },
		]
	},
	{
		id: 'frontend-design',
		label: 'frontend-design',
		description: 'Frontend and design system discussions',
		status: 'In Progress',
		priority: 'Medium',
		date: 'Feb 14',
		messages: [
			{ sender: 'Samit Barai', time: '08:30', text: 'We are done with the designs for the new dashboard. Sharing the Figma link in the thread.', color: '#3b82f6' },
			{ sender: 'Ananya K', time: '08:45', text: 'These look great! One question &mdash; are we using the existing color tokens or defining new ones for the dark mode variant?', color: '#a855f7' },
			{ sender: 'Samit Barai', time: '09:00', text: 'New tokens. The existing ones don\'t have enough contrast ratios for WCAG AA. I\'ve documented the new palette in the design system page.', color: '#3b82f6' },
			{ sender: 'Rahul S', time: '09:15', text: 'Can we make sure the component library is updated before sprint 4? <span class="mention">@Samit Barai</span> let\'s sync on this.', color: '#6366f1' },
			{ sender: 'Ananya K', time: '09:30', text: 'Also we need to migrate the remaining 12 components from styled-components to CSS modules. I\'ll create tickets for each.', color: '#a855f7' },
		]
	},
	{
		id: 'incident-response',
		label: 'incident-response',
		description: 'Production incidents and on-call',
		status: 'Resolved',
		priority: 'Critical',
		date: 'Feb 13',
		messages: [
			{ sender: 'Vikram Roy', time: '03:12', text: '<span class="mention">@here</span> ALERT: Payment gateway returning 503 for 15% of requests. Checking logs now.', color: '#ef4444' },
			{ sender: 'Priya Patel', time: '03:15', text: 'I see it too. Looks like the connection pool is exhausted on pg-primary. Connections stuck in idle-in-transaction state.', color: '#f59e0b' },
			{ sender: 'Vikram Roy', time: '03:22', text: 'Found it. A long-running query from the reconciliation batch job is holding 80 connections. Killing the query now.', color: '#ef4444' },
			{ sender: 'Priya Patel', time: '03:25', text: 'Connections recovering. 503 rate dropping &mdash; down to 2% and falling. Good catch <span class="mention">@Vikram Roy</span>.', color: '#f59e0b' },
			{ sender: 'Vikram Roy', time: '03:35', text: 'Back to 0% errors. Root cause: the recon job needs a statement timeout. Filing a follow-up ticket.', color: '#ef4444' },
			{ sender: 'Dev Sharma', time: '08:00', text: 'Post-mortem scheduled for 2pm today. <span class="mention">@Vikram Roy</span> <span class="mention">@Priya Patel</span> please prepare the timeline.', color: '#6366f1' },
		]
	}
];

function getChannelById(id: string): Channel | undefined {
	return CHANNELS.find(c => c.id === id);
}

// Activity bar: Channels tree view

interface ChannelTreeItem {
	channelId: string;
	label: string;
	description: string;
}

class ChannelsTreeDataProvider implements vscode.TreeDataProvider<ChannelTreeItem> {

	getChildren(_element?: ChannelTreeItem): ChannelTreeItem[] {
		return CHANNELS.map(c => ({
			channelId: c.id,
			label: c.label,
			description: c.description
		}));
	}

	getTreeItem(element: ChannelTreeItem): vscode.TreeItem {
		const item = new vscode.TreeItem(`# ${element.label}`, vscode.TreeItemCollapsibleState.None);
		item.id = element.channelId;
		item.description = element.description;
		item.iconPath = new vscode.ThemeIcon('comment-discussion');
		item.contextValue = 'channel';
		return item;
	}
}

// Multi-panel manager

class XyneChatManager implements vscode.Disposable {

	private readonly _panels = new Map<string, vscode.WebviewPanel>();
	private readonly _disposables: vscode.Disposable[] = [];

	constructor(
		private readonly _extensionUri: vscode.Uri
	) { }

	public show(channelId: string): void {
		const existing = this._panels.get(channelId);
		if (existing) {
			existing.reveal(vscode.ViewColumn.Active);
			return;
		}

		this._createPanel(channelId);
	}

	public restore(panel: vscode.WebviewPanel, channelId: string): void {
		this._panels.set(channelId, panel);
		const channel = getChannelById(channelId);
		if (channel) {
			this._setupPanel(panel, channel);
		}
	}

	public async openPicker(): Promise<void> {
		const items = CHANNELS.map(ch => ({
			label: `# ${ch.label}`,
			description: ch.status,
			detail: ch.description,
			channelId: ch.id
		}));

		const picked = await vscode.window.showQuickPick(items, {
			placeHolder: 'Select a channel or thread to open',
			matchOnDescription: true,
			matchOnDetail: true
		});

		if (picked) {
			this.show(picked.channelId);
		}
	}

	private _createPanel(channelId: string): void {
		const channel = getChannelById(channelId);
		if (!channel) {
			return;
		}

		const panel = vscode.window.createWebviewPanel(
			PANEL_VIEW_TYPE,
			`# ${channel.label}`,
			vscode.ViewColumn.Active,
			{
				enableScripts: true,
				retainContextWhenHidden: true,
				localResourceRoots: [this._extensionUri]
			}
		);

		this._panels.set(channelId, panel);
		this._setupPanel(panel, channel);
	}

	private _setupPanel(panel: vscode.WebviewPanel, channel: Channel): void {
		panel.webview.html = this._getHtmlForWebview(channel);

		panel.webview.onDidReceiveMessage((message) => {
			switch (message.type) {
				case 'sendMessage': {
					const text = message.text;
					if (text) {
						panel.webview.postMessage({
							type: 'addResponse',
							text: `You said: ${text}`
						});
					}
					break;
				}
			}
		}, undefined, this._disposables);

		panel.onDidDispose(() => {
			this._panels.delete(channel.id);
		}, undefined, this._disposables);
	}

	private _getHtmlForWebview(channel: Channel): string {
		const messagesHtml = channel.messages.map(m => {
			const initials = m.sender.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
			return `<div class="msg">
			<div class="msg-avatar" style="background:${m.color};">${initials}</div>
			<div class="msg-body">
				<div class="msg-header">
					<span class="msg-name">${m.sender}</span>
					<span class="msg-time">${m.time}</span>
				</div>
				<div class="msg-text">${m.text}</div>
			</div>
		</div>`;
		}).join('\n');

		const statusClass = channel.status === 'Resolved' ? 'badge-resolved'
			: channel.status === 'Planning' ? 'badge-planning'
				: channel.status === 'Active' ? 'badge-active'
					: 'badge-progress';

		const priorityClass = channel.priority === 'Critical' ? 'badge-critical'
			: channel.priority === 'High' ? 'badge-priority'
				: 'badge-medium';

		return /* html */`<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title># ${channel.label}</title>
	<style>
		* { margin: 0; padding: 0; box-sizing: border-box; }

		body {
			font-family: var(--vscode-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
			font-size: 13px;
			color: var(--vscode-foreground, #d1d5db);
			background-color: var(--vscode-editor-background, #1a1d21);
			display: flex;
			flex-direction: column;
			height: 100vh;
			overflow: hidden;
		}


		.header {
			display: flex;
			align-items: center;
			gap: 10px;
			padding: 10px 16px;
			border-bottom: 1px solid var(--vscode-widget-border, #333);
			flex-shrink: 0;
		}
		.header-hash { font-size: 16px; opacity: 0.5; }
		.header-channel {
			font-weight: 700;
			font-size: 14px;
			color: var(--vscode-foreground, #e2e8f0);
		}
		.header-topic {
			flex: 1;
			font-size: 12px;
			color: var(--vscode-descriptionForeground, #8b949e);
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}
		.badge {
			display: inline-flex;
			align-items: center;
			gap: 4px;
			padding: 2px 8px;
			border-radius: 10px;
			font-size: 11px;
			font-weight: 600;
		}
		.badge-progress { background-color: rgba(59,130,246,0.15); color: #60a5fa; }
		.badge-active { background-color: rgba(16,185,129,0.15); color: #34d399; }
		.badge-planning { background-color: rgba(168,85,247,0.15); color: #c084fc; }
		.badge-resolved { background-color: rgba(107,114,128,0.15); color: #9ca3af; }
		.badge-priority { background-color: rgba(239,68,68,0.15); color: #f87171; }
		.badge-critical { background-color: rgba(239,68,68,0.25); color: #fca5a5; }
		.badge-medium { background-color: rgba(251,191,36,0.15); color: #fbbf24; }
		.badge-date {
			color: var(--vscode-descriptionForeground, #8b949e);
			font-size: 11px;
			font-weight: 400;
		}

		.messages { flex: 1; overflow-y: auto; padding: 0; }
		.messages::-webkit-scrollbar { width: 6px; }
		.messages::-webkit-scrollbar-thumb {
			background: var(--vscode-scrollbarSlider-background, #444);
			border-radius: 3px;
		}

		.msg {
			display: flex;
			gap: 10px;
			padding: 8px 16px;
			transition: background 0.1s;
		}
		.msg:hover {
			background-color: var(--vscode-list-hoverBackground, rgba(255,255,255,0.04));
		}
		.msg-avatar {
			width: 36px; height: 36px; border-radius: 6px; flex-shrink: 0;
			display: flex; align-items: center; justify-content: center;
			font-weight: 700; font-size: 14px; color: #fff;
		}
		.msg-body { flex: 1; min-width: 0; }
		.msg-header {
			display: flex; align-items: baseline; gap: 8px; margin-bottom: 2px;
		}
		.msg-name {
			font-weight: 700; font-size: 13px;
			color: var(--vscode-foreground, #e2e8f0);
		}
		.msg-time {
			font-size: 11px;
			color: var(--vscode-descriptionForeground, #8b949e);
		}
		.msg-text {
			line-height: 1.5; word-wrap: break-word;
			color: var(--vscode-foreground, #d1d5db);
		}
		.mention {
			color: #60a5fa;
			background: rgba(59,130,246,0.12);
			padding: 0 3px; border-radius: 3px;
			font-weight: 600; cursor: pointer;
		}

		.input-area {
			border-top: 1px solid var(--vscode-widget-border, #333);
			padding: 8px 16px 10px;
			flex-shrink: 0;
		}
		.input-box {
			display: flex; align-items: flex-end;
			background: var(--vscode-input-background, #2a2d32);
			border: 1px solid var(--vscode-input-border, #444);
			border-radius: 8px; overflow: hidden;
		}
		.input-box:focus-within {
			border-color: var(--vscode-focusBorder, #0078d4);
		}
		.input-actions {
			display: flex; align-items: center; gap: 2px; padding: 0 4px;
		}
		.input-actions button {
			background: none; border: none;
			color: var(--vscode-descriptionForeground, #8b949e);
			cursor: pointer; padding: 6px; border-radius: 4px;
			font-size: 16px; line-height: 1;
			display: flex; align-items: center; justify-content: center;
		}
		.input-actions button:hover {
			color: var(--vscode-foreground, #e2e8f0);
			background: rgba(255,255,255,0.06);
		}
		#message-input {
			flex: 1; padding: 8px 10px; border: none;
			background: transparent;
			color: var(--vscode-input-foreground, #d1d5db);
			font-family: inherit; font-size: 13px;
			resize: none; min-height: 36px; max-height: 140px; outline: none;
		}
		#message-input::placeholder {
			color: var(--vscode-input-placeholderForeground, #6b7280);
		}
		.send-btn {
			background: none; border: none;
			color: var(--vscode-descriptionForeground, #8b949e);
			cursor: pointer; padding: 8px 10px;
			display: flex; align-items: center; justify-content: center;
			border-radius: 4px; transition: color 0.15s;
		}
		.send-btn:hover { color: var(--vscode-button-background, #0078d4); }
		.send-btn.active { color: var(--vscode-button-background, #0078d4); }
		.input-placeholder-label {
			font-size: 12px;
			color: var(--vscode-descriptionForeground, #6b7280);
			padding: 0 0 4px 4px;
		}

		.icon { width: 16px; height: 16px; fill: currentColor; }
		.icon-lg { width: 18px; height: 18px; }
	</style>
</head>
<body>

	<div class="header">
		<span class="header-hash">#</span>
		<span class="header-channel">${channel.label}</span>
		<span class="header-topic">${channel.description}</span>
		<span class="badge ${statusClass}">${channel.status}</span>
		<span class="badge ${priorityClass}">${channel.priority}</span>
		<span class="badge-date">${channel.date}</span>
	</div>

	<!-- Messages -->
	<div class="messages" id="chat-messages">
		${messagesHtml}
	</div>

	<!-- Input -->
	<div class="input-area">
		<div class="input-placeholder-label">Message ${channel.label}...</div>
		<div class="input-box">
			<div class="input-actions">
				<button title="Attach">+</button>
				<button title="Emoji">&#x263A;</button>
			</div>
			<textarea id="message-input" placeholder="Type a message..." rows="1"></textarea>
			<button class="send-btn" id="send-button" title="Send">
				<svg class="icon icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<line x1="22" y1="2" x2="11" y2="13"></line>
					<polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
				</svg>
			</button>
		</div>
	</div>

	<script>
		(function() {
			const vscode = acquireVsCodeApi();

			// Save channel id so it can be restored
			vscode.setState({ channelId: '${channel.id}' });

			const messagesContainer = document.getElementById('chat-messages');
			const messageInput = document.getElementById('message-input');
			const sendButton = document.getElementById('send-button');

			const avatarColors = ['#6366f1','#8b5cf6','#06b6d4','#f59e0b','#ec4899','#10b981','#ef4444','#3b82f6'];
			let colorIndex = 0;

			function getInitials(name) {
				return name.split(' ').map(function(w) { return w[0]; }).join('').toUpperCase().slice(0, 2);
			}

			function getTime() {
				const now = new Date();
				return now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
			}

			function addMessage(text, sender, color) {
				const msg = document.createElement('div');
				msg.classList.add('msg');
				const initials = getInitials(sender);
				const bgColor = color || avatarColors[colorIndex++ % avatarColors.length];
				msg.innerHTML =
					'<div class="msg-avatar" style="background:' + bgColor + ';">' + initials + '</div>' +
					'<div class="msg-body">' +
						'<div class="msg-header">' +
							'<span class="msg-name">' + sender + '</span>' +
							'<span class="msg-time">' + getTime() + '</span>' +
						'</div>' +
						'<div class="msg-text">' + escapeHtml(text) + '</div>' +
					'</div>';
				messagesContainer.appendChild(msg);
				messagesContainer.scrollTop = messagesContainer.scrollHeight;
			}

			function escapeHtml(str) {
				const div = document.createElement('div');
				div.textContent = str;
				return div.innerHTML;
			}

			function sendMessage() {
				const text = messageInput.value.trim();
				if (!text) return;
				addMessage(text, 'You', '#3b82f6');
				messageInput.value = '';
				messageInput.style.height = 'auto';
				sendButton.classList.remove('active');
				vscode.postMessage({ type: 'sendMessage', text: text });
			}

			sendButton.addEventListener('click', sendMessage);

			messageInput.addEventListener('keydown', function(e) {
				if (e.key === 'Enter' && !e.shiftKey) {
					e.preventDefault();
					sendMessage();
				}
			});

			messageInput.addEventListener('input', function() {
				messageInput.style.height = 'auto';
				messageInput.style.height = Math.min(messageInput.scrollHeight, 140) + 'px';
				sendButton.classList.toggle('active', messageInput.value.trim().length > 0);
			});

			window.addEventListener('message', function(event) {
				const message = event.data;
				switch (message.type) {
					case 'addResponse':
						addMessage(message.text, 'Xyne', '#10b981');
						break;
				}
			});

			messagesContainer.scrollTop = messagesContainer.scrollHeight;
		})();
	</script>
</body>
</html>`;
	}

	dispose(): void {
		for (const panel of this._panels.values()) {
			panel.dispose();
		}
		this._panels.clear();
		for (const disposable of this._disposables) {
			disposable.dispose();
		}
	}
}

// Activation

export function activate(context: vscode.ExtensionContext): void {
	const manager = new XyneChatManager(context.extensionUri);
	context.subscriptions.push(manager);

	// Activity bar: Channels tree view (chat directory)
	const channelsProvider = new ChannelsTreeDataProvider();
	const channelsTreeView = vscode.window.createTreeView('xyne-chat.channels', {
		treeDataProvider: channelsProvider
	});
	context.subscriptions.push(channelsTreeView);

	channelsTreeView.onDidChangeSelection(e => {
		const item = e.selection[0];
		if (item) {
			manager.show(item.channelId);
		}
	});

	// Restore panels on reload
	context.subscriptions.push(
		vscode.window.registerWebviewPanelSerializer(PANEL_VIEW_TYPE, {
			deserializeWebviewPanel: async (panel: vscode.WebviewPanel, state: { channelId?: string }) => {
				const channelId = state?.channelId;
				if (channelId) {
					manager.restore(panel, channelId);
				}
			}
		})
	);

	// Open the channel picker (primary entry point)
	context.subscriptions.push(
		vscode.commands.registerCommand('xyne-chat.openPicker', () => {
			manager.openPicker();
		})
	);

	// Legacy / alias command that also opens the picker
	context.subscriptions.push(
		vscode.commands.registerCommand('xyne-chat.open', () => {
			manager.openPicker();
		})
	);
}
