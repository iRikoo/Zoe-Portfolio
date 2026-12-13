<script lang="ts">
	import { onMount } from 'svelte';
	import { model } from '#lib/content/model.ts';

	let parallax = $state<HTMLElement>();

	const [firstName, ...rest] = model.name.split(' ');
	const lastName = rest.join(' ');

	// JS fallback for browsers without scroll-driven animations (CSS handles the rest).
	onMount(() => {
		if (CSS.supports('animation-timeline: scroll()')) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let frame = 0;
		const onScroll = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				const y = Math.min(window.scrollY, window.innerHeight) * 0.24;
				if (parallax) parallax.style.transform = `translate3d(0, ${y}px, 0)`;
			});
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', onScroll);
		};
	});
</script>

<section class="relative overflow-hidden" aria-labelledby="hero-name">
	<div
		class="wrap grid min-h-[calc(100svh-4rem)] grid-rows-[1fr_auto] md:min-h-[calc(100svh-5rem)]"
	>
		<!-- Name and photo share one grid cell: name behind (z-0), photo in front (z-10) -->
		<div class="grid min-h-[34rem] place-items-center *:[grid-area:1/1] md:min-h-[40rem]">
			<div
				bind:this={parallax}
				class="hero-parallax z-0 w-full self-start pt-[8svh] md:self-center md:pt-0 md:pb-[12%]"
			>
				<!-- First name sits left of the photo, last name right; stacked on mobile.
				     Each letter rises from behind a mask, one after another. -->
				<h1
					id="hero-name"
					aria-label={model.name}
					class="flex flex-col items-center font-serif text-[36vw] leading-[0.8] font-light tracking-[-0.035em] whitespace-nowrap md:flex-row md:items-baseline md:justify-between md:text-[clamp(5rem,21vw,19rem)]"
				>
					{#each [firstName, lastName] as word, w (w)}
						<span class="flex" aria-hidden="true">
							{#each [...word] as letter, i (i)}
								<span class="letter-mask">
									<span class="letter" style:--d={w * firstName.length + i}>{letter}</span>
								</span>
							{/each}
						</span>
					{/each}
				</h1>
			</div>

			<!-- Hero photo in the arch. It's the first thing seen, so it loads eagerly at high priority. -->
			<div
				class="intro-photo relative z-10 aspect-[460/680] w-[72%] max-w-[29rem] self-end overflow-hidden rounded-t-full bg-ink sm:w-[44%] md:w-[36%]"
			>
				<enhanced:img
					src={model.heroPhoto}
					alt={model.heroAlt}
					sizes="(min-width: 768px) 36vw, (min-width: 640px) 44vw, 72vw"
					loading="eager"
					fetchpriority="high"
					class="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
				/>
			</div>
		</div>

		<div
			class="intro-meta flex flex-col items-center gap-1 border-t border-base-300 py-5 text-center md:flex-row md:items-baseline md:justify-between md:py-7 md:text-left"
		>
			<p class="font-serif text-[1.5rem] leading-tight italic">{model.role}</p>
			<p class="text-[0.8125rem] font-medium text-muted">Based in {model.city}</p>
		</div>
	</div>
</section>
