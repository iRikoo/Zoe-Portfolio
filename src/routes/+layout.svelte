<script lang="ts">
	import '@fontsource/cormorant-garamond/300.css';
	import '@fontsource/cormorant-garamond/300-italic.css';
	import '@fontsource/cormorant-garamond/400.css';
	import '@fontsource/dm-sans/400.css';
	import '@fontsource/dm-sans/500.css';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { model } from '#lib/content/model.ts';
	import Nav from '#lib/components/Nav.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!-- Loading screen: shown once per visit by the inline script in app.html -->
<div class="loader" aria-hidden="true">
	<div class="loader-panels">
		{#each [0, 1, 2, 3, 4] as i (i)}
			<div class="loader-panel" style:--i={i}></div>
		{/each}
	</div>
	<!-- Dark panels over the light site, so the lift always shows -->
	<div class="loader-content absolute inset-0 text-base-100">
		<!-- Centre: the name comes into focus letter by letter, like a lens pulling focus -->
		<div class="absolute inset-0 flex flex-col items-center justify-center gap-7">
			<p
				class="font-serif text-[clamp(3rem,9vw,6.5rem)] leading-none font-light tracking-[0.04em] italic"
			>
				{#each [...model.name] as letter, i (i)}
					<span class="loader-letter" style:--i={i}>{letter === ' ' ? ' ' : letter}</span>
				{/each}
			</p>
			<span class="loader-bar block h-px w-[min(18rem,60vw)] bg-base-100/70"></span>
		</div>
		<!-- Corners: place and a quiet counter -->
		<div
			class="absolute inset-x-0 bottom-0 wrap flex items-end justify-between pb-8 text-[0.8125rem] text-base-100/60 md:pb-10"
		>
			<p class="loader-city">{model.city}</p>
			<p class="loader-count font-medium text-base-100/85 tabular-nums"></p>
		</div>
	</div>
</div>

<a
	href="#main"
	class="btn fixed top-3 left-3 z-[60] -translate-y-24 btn-primary btn-sm focus:translate-y-0"
>
	Skip to content
</a>

<div id="top" class="flex min-h-svh flex-col">
	<Nav />
	<main id="main" class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
