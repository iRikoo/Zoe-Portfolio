<script lang="ts">
	import type { Shoot } from '#lib/content/shoots.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import PhotoCard from './PhotoCard.svelte';

	let { items, onopen }: { items: Shoot[]; onopen: (index: number) => void } = $props();
</script>

<!-- CSS columns: Tall / Portrait / Classic ratios give the stagger -->
<ul class="columns-1 gap-8 sm:columns-2 lg:columns-3">
	{#each items as shoot, i (shoot.id)}
		<li class="mb-12 break-inside-avoid" use:reveal={{ variant: 'image', delay: (i % 3) * 90 }}>
			<PhotoCard
				{shoot}
				sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
				onopen={() => onopen(i)}
			/>
		</li>
	{/each}
</ul>
