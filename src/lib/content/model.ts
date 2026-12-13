// All model details live here, so text changes never touch markup.
// Placeholder content from the Figma draft: swap in the real name, bio, stats and contacts before launch.

import type { EnhancedImage } from './shoots.ts';

export type Stat = { label: string; value: string };
export type Skill = { name: string; description: string };
export type Social = { label: string; handle: string; href: string };

// Photos live in src/lib/assets/photos and are imported with `?enhanced`,
// which makes resized AVIF/WebP versions at build time.
import heroPhoto from '#lib/assets/photos/hero-dsc01527.jpg?enhanced';
import portraitPhoto from '#lib/assets/photos/about-dsc01946.jpg?enhanced';

const portrait: EnhancedImage | undefined = portraitPhoto;

export const model = {
	portrait,
	heroPhoto,
	heroAlt: 'Zoe Ang in a pink feathered hat and gown, on a black background',
	portraitAlt: 'Portrait of Zoe Ang',
	name: 'Zoe Ang',
	firstName: 'Zoe',
	role: 'Lyceum of the Philippines University – Batangas',
	city: 'Batangas City',
	statement:
		'Zoe is a first-year Multimedia Arts student at LPU\u2060-\u2060Batangas and an aspiring model based in Batangas City. She was a candidate in Ms. LPU 2026. On campus, she dances with the varsity team and serves on the CCBA Student Council.',
	bio: 'She got her start after being scouted to model. Next, she wants to compete in more pageants, both at LPU\u2060-\u2060Batangas and beyond it.',
	stats: [
		{ label: 'Age', value: '18' },
		{ label: 'Height', value: '170 cm / 5′7″' },
		{ label: 'Weight', value: '45 kg' },
		{ label: 'Shoes', value: '8 / 8.5' },
		{ label: 'Hair', value: 'Burgundy' },
		{ label: 'Eyes', value: 'Dark brown' }
	] satisfies Stat[],
	skills: [
		{ name: 'Runway', description: 'Confident walk for shows, fittings and presentations.' },
		{ name: 'Editorial posing', description: 'Strong angles and storytelling for magazine work.' },
		{ name: 'Commercial & lifestyle', description: 'Natural, warm expression for brands and ads.' },
		{
			name: 'Beauty close-ups',
			description: 'Skin, hair and makeup campaigns with tight framing.'
		},
		{
			name: 'CCBA Student Council',
			description:
				'Student leadership at LPU-Batangas, from running campus events to representing the council on camera.'
		}
	] satisfies Skill[],
	contact: { email: 'zoeang.apple@gmail.com' },
	socials: [
		{
			label: 'Instagram',
			handle: '@zonextdoorrr',
			href: 'https://www.instagram.com/zonextdoorrr/'
		},
		{ label: 'Facebook', handle: 'Zoe Ang', href: 'https://www.facebook.com/share/19rRpNHLmX/' }
	] satisfies Social[]
};

/** Copyright credit in the footer: "© <year> <name>". */
export const credit = { name: 'Raiven Ramos' };

export const bookingHref = `mailto:${model.contact.email}?subject=${encodeURIComponent(
	`Booking enquiry: ${model.name}`
)}`;
