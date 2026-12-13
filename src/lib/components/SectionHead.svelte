<script lang="ts">
	import type { Snippet } from 'svelte';
	import { reveal } from '#lib/actions/reveal.ts';

	let { id, title, aside }: { id: string; title: string; aside?: Snippet } = $props();
</script>

<div class="relative flex items-baseline justify-between pt-4">
	<!-- Hairline draws across as the section scrolls in -->
	<span
		class="absolute inset-x-0 top-0 h-px bg-base-300"
		aria-hidden="true"
		use:reveal={{ variant: 'line' }}
	></span>
	<h2 {id} class="text-[0.8125rem] font-medium text-muted" use:reveal={150}>{title}</h2>
	{#if aside}
		<div class="text-[0.8125rem] font-medium" use:reveal={250}>{@render aside()}</div>
	{/if}
</div>
