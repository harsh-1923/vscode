/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import type { Channel } from '../types/index.js';

export const CHANNELS: Channel[] = [
	{
		id: 'hsbc-acquiring',
		label: 'hsbc-acquiring-new',
		description: 'HSBC bank integration and acquiring pipeline',
		status: 'In Progress',
		priority: 'High',
		date: 'Feb 14',
		messages: [
			{ id: 'msg_1', sender: 'Rahul S', time: '14:01', text: 'Let\'s quickly collate a list of pending items and add to this space <span class="mention">@Pallab</span> <span class="mention">@Shakthi</span> can you please take a look?', color: '#6366f1' },
			{ id: 'msg_2', sender: 'Malav Shah', time: '14:05', text: 'The document defines 172.16.0.0/22 as the OpenStack management network. Can you clarify how L2 connectivity for this subnet is ensured across all nodes, given that the NICs are connected to Arista switch ports with pre-existing trunk configurations?', color: '#8b5cf6' },
			{ id: 'msg_3', sender: 'Ishan Sharma', time: '19:22', text: 'Who is our poc for brazil integration? <span class="mention">@Matthew</span> ?', color: '#06b6d4' },
			{ id: 'msg_4', sender: 'Sashi Kumar', time: '20:10', text: 'Ah ok got it! Let\'s prioritize this for sprint 3. I think we can make it work with the current timeline. I\'ll reach out to the team to confirm.', color: '#f59e0b' },
			{ id: 'msg_5', sender: 'Neha', time: '20:21', text: 'For the AWS Connect, for now we are thinking this flow &mdash; VPN Site To Site will make the network behaves as one, AWS network, next hop for a subnet will be VPN Tunnel and for the Fortinet FW (On prem tunnel endpoint), the next hop will be IPs advertised by OpenStack as the external network IPs.', color: '#ec4899' },
			{ id: 'msg_6', sender: 'Malav Shah', time: '20:40', text: 'Scott from HSBC reached out yesterday asking about the progress of bank integration.<br><span class="mention">@here</span> can someone share updates on where we are with this?', color: '#8b5cf6' },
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
			{ id: 'msg_7', sender: 'Arjun Mehta', time: '09:15', text: 'The new k8s cluster is up and running. All pods healthy across 3 availability zones.', color: '#10b981' },
			{ id: 'msg_8', sender: 'Priya Patel', time: '09:30', text: 'Great! Did we configure the auto-scaler with the updated limits? Last time it maxed out at 12 nodes.', color: '#f59e0b' },
			{ id: 'msg_9', sender: 'Arjun Mehta', time: '09:45', text: 'Yes, updated to 24 nodes max. Also added PDB for the stateful services so they don\'t get evicted during scale-down.', color: '#10b981' },
			{ id: 'msg_10', sender: 'Dev Sharma', time: '10:20', text: 'Can we get Prometheus + Grafana dashboards set up for the new cluster? <span class="mention">@Arjun Mehta</span> do you have the service account ready?', color: '#6366f1' },
			{ id: 'msg_11', sender: 'Arjun Mehta', time: '10:35', text: 'SA is ready. I\'ll share the kubeconfig with monitoring namespace access. <span class="mention">@Dev Sharma</span> check your DMs.', color: '#10b981' },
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
			{ id: 'msg_12', sender: 'Neha', time: '11:00', text: 'For AWS Connect, the proposed network flow involves a VPN Site-to-Site connection, effectively integrating the on-premises network with the AWS cloud as a single, cohesive unit.', color: '#ec4899' },
			{ id: 'msg_13', sender: 'Vikram Roy', time: '11:20', text: 'What about the latency requirements? The trading engine needs sub-5ms round trips to the matching engine.', color: '#ef4444' },
			{ id: 'msg_14', sender: 'Neha', time: '11:45', text: 'Direct Connect would be better for that. VPN is fine for the Kafka replication and batch workloads, but anything latency-sensitive should go through DX.', color: '#ec4899' },
			{ id: 'msg_15', sender: 'Sashi Kumar', time: '12:10', text: 'Agreed. Let\'s split the migration into two phases: Phase 1 for batch + async, Phase 2 for real-time once DX is provisioned.', color: '#f59e0b' },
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
			{ id: 'msg_16', sender: 'Samit Barai', time: '08:30', text: 'We are done with the designs for the new dashboard. Sharing the Figma link in the thread.', color: '#3b82f6' },
			{ id: 'msg_17', sender: 'Ananya K', time: '08:45', text: 'These look great! One question &mdash; are we using the existing color tokens or defining new ones for the dark mode variant?', color: '#a855f7' },
			{ id: 'msg_18', sender: 'Samit Barai', time: '09:00', text: 'New tokens. The existing ones don\'t have enough contrast ratios for WCAG AA. I\'ve documented the new palette in the design system page.', color: '#3b82f6' },
			{ id: 'msg_19', sender: 'Rahul S', time: '09:15', text: 'Can we make sure the component library is updated before sprint 4? <span class="mention">@Samit Barai</span> let\'s sync on this.', color: '#6366f1' },
			{ id: 'msg_20', sender: 'Ananya K', time: '09:30', text: 'Also we need to migrate the remaining 12 components from styled-components to CSS modules. I\'ll create tickets for each.', color: '#a855f7' },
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
			{ id: 'msg_21', sender: 'Vikram Roy', time: '03:12', text: '<span class="mention">@here</span> ALERT: Payment gateway returning 503 for 15% of requests. Checking logs now.', color: '#ef4444' },
			{ id: 'msg_22', sender: 'Priya Patel', time: '03:15', text: 'I see it too. Looks like the connection pool is exhausted on pg-primary. Connections stuck in idle-in-transaction state.', color: '#f59e0b' },
			{ id: 'msg_23', sender: 'Vikram Roy', time: '03:22', text: 'Found it. A long-running query from the reconciliation batch job is holding 80 connections. Killing the query now.', color: '#ef4444' },
			{ id: 'msg_24', sender: 'Priya Patel', time: '03:25', text: 'Connections recovering. 503 rate dropping &mdash; down to 2% and falling. Good catch <span class="mention">@Vikram Roy</span>.', color: '#f59e0b' },
			{ id: 'msg_25', sender: 'Vikram Roy', time: '03:35', text: 'Back to 0% errors. Root cause: the recon job needs a statement timeout. Filing a follow-up ticket.', color: '#ef4444' },
			{ id: 'msg_26', sender: 'Dev Sharma', time: '08:00', text: 'Post-mortem scheduled for 2pm today. <span class="mention">@Vikram Roy</span> <span class="mention">@Priya Patel</span> please prepare the timeline.', color: '#6366f1' },
		]
	}
];
