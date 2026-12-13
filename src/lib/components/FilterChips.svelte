<script lang="ts">
	import { categories, toSlug } from '#lib/content/shoots.ts';

	let { active, count }: { active: string; count: number } = $props();

	const chips = [
		{ slug: 'all', label: 'All', href: '?' },
		...categories.map((c) => ({ slug: toSlug(c), label: c, href: `?cat=${toSlug(c)}` }))
	];
</script>

<!-- Sticks under the nav while scrolling the gallery -->
<div
	class="sticky top-16 z-30 border-y border-base-300/70 bg-base-100/85 backdrop-blur-md md:top-20"
>
	<div class="wrap flex items-center justify-between gap-6 py-4">
		<nav
			aria-label="Filter by category"
			class="-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 md:mx-0 md:px-0"
		>
			{#each chips as chip (chip.slug)}
				<a
					href={chip.href}
					data-sveltekit-noscroll
					data-sveltekit-replacestate
					aria-current={active === chip.slug ? 'true' : undefined}
					class={[
						'btn h-9 min-h-9 shrink-0 rounded-full px-4 text-[0.8125rem] font-medium shadow-none',
						active === chip.slug
							? 'btn-primary'
							: 'border-base-300 bg-transparent hover:border-base-content hover:bg-transparent'
					]}
				>
					{chip.label}
				</a>
			{/each}
		</nav>
		<p class="hidden shrink-0 text-[0.8125rem] text-muted sm:block" aria-live="polite">
			{count}
			{count === 1 ? 'work' : 'works'}
		</p>
	</div>
</div>
