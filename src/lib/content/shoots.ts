// Photoshoots shown on Home (featured) and on /portfolio.
// To add a real photo: put it in src/lib/assets/photos and set
//   image: (await import('#lib/assets/photos/quiet-hours.jpg?enhanced')).default
// or import it at the top of this file with `?enhanced` and pass it as `image`.

import councilCover from '#lib/assets/photos/council-candidate.webp?enhanced';
import studioChair from '#lib/assets/photos/studio-chair.webp?enhanced';
import msLpu from '#lib/assets/photos/ms-lpu-2026.webp?enhanced';
import msLpuStage from '#lib/assets/photos/ms-lpu-2026-stage.jpg?enhanced';
import bare from '#lib/assets/photos/bare-crop.webp?enhanced';
import msValentine from '#lib/assets/photos/ms-valentine-2025.webp?enhanced';
import introShoot from '#lib/assets/photos/introductory-shoot.webp?enhanced';
import casualShoot from '#lib/assets/photos/casual-shoot.webp?enhanced';

export const categories = ['Editorial', 'Commercial', 'Runway', 'Beauty'] as const;
export type Category = (typeof categories)[number];

/** Tall ≈ 2:3, Poster 5:7 (event posters, keeps logos in frame), Portrait 3:4, Cover 4:5 (magazine-style covers), Classic 5:6 */
export type Ratio = 'tall' | 'poster' | 'portrait' | 'cover' | 'classic';

/** Shape of an `?enhanced` image import (vite-imagetools Picture). */
export type EnhancedImage = {
	sources: Record<string, string>;
	img: { src: string; w: number; h: number };
};

export type Shoot = {
	id: string;
	title: string;
	category: Category;
	year: number;
	ratio: Ratio;
	alt: string;
	featured?: boolean;
	image?: EnhancedImage;
	/** Where to centre the crop when the card shape differs from the photo (CSS object-position), e.g. '55% 50%'. */
	focus?: string;
};

export const shoots: Shoot[] = [
	{
		id: 'mafia-ms-lpu-shoot',
		title: 'MAFIA Ms. LPU Shoot',
		category: 'Editorial',
		year: 2026,
		ratio: 'cover',
		alt: 'Magazine-style cover reading Candidate, Miss LPU, Zoe Ang: a close-up of Zoe with glittering makeup, a sequinned pink hat and a jewelled purple necklace',
		featured: true,
		image: councilCover
	},
	{
		id: 'ms-lpu-2026',
		title: 'Ms. LPU 2026',
		category: 'Editorial',
		year: 2026,
		ratio: 'poster',
		alt: 'Zoe kneeling on a ship deck at sunset in a red lace dress, holding a red net over her head',
		featured: true,
		image: msLpu
	},
	{
		id: 'introductory-shoot',
		title: 'Introductory Shoot',
		category: 'Editorial',
		year: 2026,
		ratio: 'cover',
		alt: 'Pistakasan 2026 Dance Varsity poster: Zoe crouching in an oversized white number 23 jersey and striped shorts, chin on her hand, sunglasses on her head, against green and gold',
		image: introShoot
	},
	{
		id: 'ms-lpu-2026-stage',
		title: 'Ms. LPU 2026 Pageant',
		category: 'Runway',
		year: 2026,
		ratio: 'tall',
		alt: 'Zoe on the pageant stage as contestant 11, in a white fringed two-piece, hand on hip under the stage lights',
		featured: true,
		image: msLpuStage,
		focus: '55% 50%'
	},
	{
		id: 'bare',
		title: 'Bare',
		category: 'Beauty',
		year: 2025,
		ratio: 'portrait',
		alt: 'Zoe in a red lace-up top, wide grey jeans and glasses, standing by curved windows and glass blocks overlooking the city',
		featured: true,
		image: bare
	},
	{
		id: 'council-shoot',
		title: 'Council Photoshoot',
		category: 'Editorial',
		year: 2026,
		ratio: 'tall',
		alt: 'Zoe seated sideways on a black chair against a grey studio backdrop, in a grey vest, striped shirt, dark jeans and silver sneakers',
		image: studioChair
	},
	{
		id: 'casual-shoot',
		title: 'Casual Shoot',
		category: 'Commercial',
		year: 2026,
		ratio: 'portrait',
		alt: 'Behind the scenes in a studio: Zoe in a red football jersey, black cap, pinstripe shorts and red sneakers, posing between two LED lights',
		image: casualShoot
	},
	{
		id: 'ms-valentine-2026',
		title: 'Ms. Valentine 2026',
		category: 'Runway',
		year: 2026,
		ratio: 'tall',
		alt: 'Zoe smiling over her shoulder on stage in a red strapless dress with a petal skirt, red and white balloons behind her',
		image: msValentine
	}
];

export const featuredShoots = shoots.filter((s) => s.featured);

export const toSlug = (c: Category) => c.toLowerCase();
