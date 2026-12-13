<script lang="ts">
	import { model } from '#lib/content/model.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import SectionHead from './SectionHead.svelte';
	import StatGrid from './StatGrid.svelte';
</script>

<section id="about" class="wrap pt-24 pb-20 md:pt-36 md:pb-32" aria-labelledby="about-title">
	<SectionHead id="about-title" title="About" />

	<!-- Portrait left, text right. On large screens both columns share the same top and bottom edge. -->
	<div class="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
		<div
			class="relative aspect-[4/5] overflow-hidden rounded-box bg-neutral lg:aspect-auto lg:min-h-[36rem]"
			use:reveal={{ variant: 'image' }}
		>
			{#if model.portrait}
				<enhanced:img
					src={model.portrait}
					alt={model.portraitAlt}
					sizes="(min-width: 1024px) 40vw, 100vw"
					loading="lazy"
					class="parallax-media absolute inset-0 h-full w-full object-cover object-[50%_30%]"
				/>
			{:else}
				<!-- Portrait holder: replace with model.portrait in model.ts -->
				<div
					class="photo-ph parallax-media"
					role="img"
					aria-label={model.portraitAlt}
					style:--angle="185deg"
					style:--lx="70%"
					style:--ly="14%"
				></div>
			{/if}
		</div>

		<div class="flex flex-col justify-between gap-12" use:reveal={120}>
			<div>
				<p
					class="text-left font-serif text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.2] font-light tracking-[-0.01em] hyphens-none lg:text-justify"
				>
					{model.statement}
				</p>
				<p
					class="mt-8 text-left text-[1rem] leading-relaxed hyphens-none text-muted sm:text-justify"
				>
					{model.bio}
				</p>
			</div>

			<StatGrid stats={model.stats} />
		</div>
	</div>
</section>
