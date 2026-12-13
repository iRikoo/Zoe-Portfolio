<script lang="ts">
	import type { Stat } from '#lib/content/model.ts';
	import { reveal } from '#lib/actions/reveal.ts';

	let { stats }: { stats: Stat[] } = $props();
</script>

<!-- Laid out like a model comp card: label above, measurement below -->
<dl class="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
	{#each stats as stat, i (stat.label)}
		<div class="border-t border-base-300 py-5" use:reveal={(i % 3) * 70}>
			<dt class="text-[0.8125rem] text-muted">{stat.label}</dt>
			<dd class="mt-1 font-serif text-[1.5rem] leading-tight lining-nums">{stat.value}</dd>
		</div>
	{/each}
</dl>
