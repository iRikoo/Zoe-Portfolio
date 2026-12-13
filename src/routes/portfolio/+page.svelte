<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/env';
	import { page } from '$app/state';
	import { model } from '#lib/content/model.ts';
	import { categories, shoots, toSlug } from '#lib/content/shoots.ts';
	import FilterChips from '#lib/components/FilterChips.svelte';
	import MasonryGrid from '#lib/components/MasonryGrid.svelte';
	import Lightbox from '#lib/components/Lightbox.svelte';

	const slugs = categories.map(toSlug);
	const years = shoots.map((s) => s.year);
	const range = `${Math.min(...years)} to ${Math.max(...years)}`;

	// The filter lives in the URL (?cat=editorial) so filtered views can be shared.
	// Search params aren't available while prerendering, so the static page shows "All".
	// The page must first match that static "All" markup and only then apply the filter:
	// filtering during hydration would reuse the first cards' images under the wrong titles.
	let hydrated = $state(false);
	onMount(() => (hydrated = true));

	const active = $derived.by(() => {
		if (!browser || !hydrated) return 'all';
		const cat = page.url.searchParams.get('cat');
		return cat && slugs.includes(cat) ? cat : 'all';
	});
	const visible = $derived(
		active === 'all' ? shoots : shoots.filter((s) => toSlug(s.category) === active)
	);

	let lightbox = $state<{ show: (index: number) => void }>();
</script>

<svelte:head>
	<title>Portfolio: {model.name}</title>
	<meta
		name="description"
		content="Editorial, runway, commercial and beauty work by {model.name}, {range}."
	/>
	<meta property="og:title" content="Portfolio: {model.name}" />
</svelte:head>

<header
	class="wrap grid gap-8 pt-14 pb-12 md:grid-cols-[1fr_22.5rem] md:items-end md:pt-24 md:pb-20"
>
	<h1
		class="intro-name font-serif text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.9] font-light tracking-[-0.03em]"
	>
		Portfolio
	</h1>
	<div class="intro-meta">
		<p class="font-serif text-[1.5rem] leading-tight italic">Selected work, {range}</p>
		<p class="mt-3 text-[0.9375rem] leading-relaxed text-muted">
			Editorial, runway and commercial work.
		</p>
	</div>
</header>

<FilterChips {active} count={visible.length} />

<div class="wrap pt-10 pb-24 md:pt-14 md:pb-32">
	<MasonryGrid items={visible} onopen={(i: number) => lightbox?.show(i)} />
</div>

<Lightbox bind:this={lightbox} items={visible} />
