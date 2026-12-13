<script lang="ts">
	import type { Ratio, Shoot } from '#lib/content/shoots.ts';
	import PhotoMedia from './PhotoMedia.svelte';

	let {
		shoot,
		sizes = '(min-width: 1024px) 400px, 100vw',
		href,
		onopen
	}: { shoot: Shoot; sizes?: string; href?: string; onopen?: () => void } = $props();

	const aspect: Record<Ratio, string> = {
		tall: 'aspect-[2/3]',
		poster: 'aspect-[5/7]',
		cover: 'aspect-[4/5]',
		portrait: 'aspect-[3/4]',
		classic: 'aspect-[5/6]'
	};
</script>

{#snippet media()}
	<!-- Posters and covers keep their logos and text at the edges, so they skip the scroll drift (it zooms slightly). -->
	<PhotoMedia
		{shoot}
		{sizes}
		parallax={shoot.ratio !== 'poster' && shoot.ratio !== 'cover'}
		class="{aspect[
			shoot.ratio
		]} w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
	/>
{/snippet}

<figure class="group">
	<div class="overflow-hidden rounded-box">
		{#if onopen}
			<button
				type="button"
				class="block w-full cursor-zoom-in"
				aria-label="View {shoot.title} larger"
				onclick={onopen}
			>
				{@render media()}
			</button>
		{:else if href}
			<a {href} class="block" aria-label="{shoot.title}, {shoot.category} {shoot.year}">
				{@render media()}
			</a>
		{:else}
			{@render media()}
		{/if}
	</div>
	<figcaption class="mt-4 flex items-baseline justify-between gap-4">
		<span class="font-serif text-[1.375rem] leading-tight">{shoot.title}</span>
		<span class="shrink-0 text-[0.8125rem] text-muted">{shoot.category}, {shoot.year}</span>
	</figcaption>
</figure>
