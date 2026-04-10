// UI store — panel content, help modal, nav dot hover state.

import type { SceneObjectKey } from './scene.svelte.js';
import { resume } from '$lib/data/resume.js';

// ─── Panel ────────────────────────────────────────────────────────────────────

export type PanelContent = {
	title: string;
	html: string;
} | null;

export const panel = $state({
	open: false,
	content: null as PanelContent
});

/** Generate panel HTML from resume data for a given object key. */
function buildPanelContent(key: SceneObjectKey): PanelContent {
	if (!key) return null;

	switch (key) {
		case 'laptop': {
			const projectCards = resume.projects
				.map(
					(p) => `
					<div class="panel-card">
						<h3>${p.name}</h3>
						<p>${p.desc}</p>
						<div class="tech-tags">${p.tech.map((t) => `<span>${t}</span>`).join('')}</div>
					</div>`
				)
				.join('');
			return { title: 'Projects', html: `<div class="panel-cards">${projectCards}</div>` };
		}

		case 'bookshelf': {
			const { frontend, backend, tools } = resume.skills;
			const section = (label: string, items: string[]) => `
				<div class="skill-group">
					<h3>${label}</h3>
					<ul>${items.map((s) => `<li>${s}</li>`).join('')}</ul>
				</div>`;
			return {
				title: 'Skills',
				html: section('Frontend', frontend) + section('Backend', backend) + section('Tools', tools)
			};
		}

		case 'frame': {
			const { name, bio, facts, links, image } = resume.about;
			return {
				title: 'About Me',
				html: `
					<div class="about-panel">
						<h1 class="photo-text-mask">${name}</h1>
						${image ? `<div class="profile-image-wrap"><img src="${image}" alt="${name}" class="profile-image"/></div>` : ''}
						<p>${bio}</p>
						<div class="skill-group">
							<h3>Personal Facts</h3>
							<ul>${facts.map((f) => `<li>${f}</li>`).join('')}</ul>
						</div>
						<div class="links-row">
							${links.map((l) => `<a href="${l.url}" class="link-btn ${l.type}" target="_blank" rel="noopener">${l.label}</a>`).join('')}
						</div>
					</div>`
			};
		}

		case 'character': {
			const { email, mobile, github, linkedin, twitter, location, available } = resume.contact;
			return {
				title: 'Contact',
				html: `
					<div class="contact-panel">
						${available ? '<p class="available-badge">Available for work</p>' : ''}
						<ul>
							<li><strong>Email</strong> <a href="mailto:${email}">${email}</a></li>
							<li><strong>Mobile</strong> <a href="tel:${mobile}">${mobile}</a></li>
							<li><strong>GitHub</strong> <a href="https://${github}" target="_blank" rel="noopener">${github}</a></li>
							<li><strong>LinkedIn</strong> <a href="https://${linkedin}" target="_blank" rel="noopener">${linkedin}</a></li>
							<li><strong>Twitter</strong> ${twitter}</li>
							<li><strong>Location</strong> ${location}</li>
						</ul>
					</div>`
			};
		}

		case 'clock': {
			const { title, desc, tools, metrics } = resume.observability;
			const h = new Date().getHours();
			const m = new Date().getMinutes();
			const timeStr = `${h % 12 || 12}:${m < 10 ? '0' : ''}${m} ${h >= 12 ? 'PM' : 'AM'}`;
			
			const section = (label: string, items: string[]) => `
				<div class="skill-group">
					<h3>${label}</h3>
					<ul>${items.map((s) => `<li>${s}</li>`).join('')}</ul>
				</div>`;
				
			return {
				title: title,
				html: `
					<div class="about-panel">
						<div class="contact-panel" style="margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 15px;">
							<p class="available-badge">System Time: ${timeStr}</p>
							<p style="font-size: 13px; opacity: 0.7;">Clock is synced to ${Intl.DateTimeFormat().resolvedOptions().timeZone}</p>
						</div>
						<p>${desc}</p>
						${section('Monitoring Tools', tools)}
						${section('Logging & Metrics', metrics)}
					</div>`
			};
		}

		default:
			return null;
	}
}

export function openPanel(key: SceneObjectKey) {
	panel.content = buildPanelContent(key);
	panel.open = !!panel.content;
}

export function closePanel() {
	panel.open = false;
	// Delay clearing content so close animation can finish
	setTimeout(() => {
		panel.content = null;
	}, 300);
}

// ─── Help modal ───────────────────────────────────────────────────────────────

export const help = $state({ open: false });

export function toggleHelp() {
	help.open = !help.open;
}

export function closeHelp() {
	help.open = false;
}

// ─── Mobile notice ────────────────────────────────────────────────────────────

export const mobile = $state({ dismissed: false });

export function dismissMobileNotice() {
	mobile.dismissed = true;
}
