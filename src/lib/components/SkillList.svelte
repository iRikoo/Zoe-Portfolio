<script lang="ts">
	import { model } from '#lib/content/model.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import SectionHead from './SectionHead.svelte';
</script>

<section id="skills" class="wrap pb-20 md:pb-32" aria-labelledby="skills-title">
	<SectionHead id="skills-title" title="Skills" />

	<ul class="mt-6 md:mt-10">
		{#each model.skills as skill, i (skill.name)}
			<li
				class="grid gap-2 border-b border-base-300 py-6 last:border-b-0 md:grid-cols-[1fr_24rem] md:items-baseline md:gap-12 md:py-8"
				use:reveal={{ variant: 'left', delay: i * 80 }}
			>
				<h3
					class="font-serif text-[clamp(1.875rem,3.4vw,2.875rem)] leading-[1.05] font-light tracking-[-0.01em]"
				>
					{skill.name}
				</h3>
				<p class="text-[0.9375rem] leading-relaxed text-muted">{skill.description}</p>
			</li>
		{/each}
	</ul>
</section>
