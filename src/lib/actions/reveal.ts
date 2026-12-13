export type RevealVariant = 'up' | 'left' | 'image' | 'line';
export type RevealOptions = number | { delay?: number; variant?: RevealVariant };

/**
 * Scroll reveal. Plays each time the element is scrolled into view from below;
 * it resets once the element drops back below the screen, so scrolling up never
 * hides what you've already read.
 *
 *   <div use:reveal>                                  fade up
 *   <div use:reveal={120}>                            fade up, 120 ms delay (for staggering)
 *   <div use:reveal={{ variant: 'image', delay: 80 }}> photo wipe
 */
export function reveal(node: HTMLElement, options: RevealOptions = 0) {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const { delay = 0, variant = 'up' } = typeof options === 'number' ? { delay: options } : options;

	node.style.setProperty('--reveal-delay', `${delay}ms`);
	// Already on screen at load: show it straight away, no animation.
	if (node.getBoundingClientRect().top < window.innerHeight) node.classList.add('is-visible');
	node.dataset.reveal = variant;

	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.classList.add('is-visible');
				} else {
					const viewportBottom = entry.rootBounds?.bottom ?? window.innerHeight;
					if (entry.boundingClientRect.top >= viewportBottom) node.classList.remove('is-visible');
				}
			}
		},
		{ rootMargin: '0px 0px -8% 0px' }
	);
	io.observe(node);

	return {
		destroy() {
			io.disconnect();
		}
	};
}
