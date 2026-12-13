<script lang="ts">
	import { featuredShoots, toSlug } from '#lib/content/shoots.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import PhotoCard from './PhotoCard.svelte';
	import SectionHead from './SectionHead.svelte';
</script>

<section id="work" class="pb-24 md:pb-36" aria-labelledby="work-title">
	<div class="wrap">
		<SectionHead id="work-title" title="Photoshoots">
			{#snippet aside()}
				<a href="/portfolio" class="link-line">See all work</a>
			{/snippet}
		</SectionHead>
	</div>

	<!-- Swipe row on mobile, four columns from md up -->
	<ul
		class="mt-10 carousel w-full carousel-start scroll-px-5 gap-4 px-5 md:wrap md:mt-14 md:grid md:grid-cols-4 md:items-start md:gap-6 md:overflow-visible"
	>
		{#each featuredShoots as shoot, i (shoot.id)}
			<li
				class="carousel-item w-[72vw] max-w-80 md:w-auto md:max-w-none"
				use:reveal={{ variant: 'image', delay: i * 110 }}
			>
				<div class="w-full">
					<PhotoCard
						{shoot}
						href="/portfolio?cat={toSlug(shoot.category)}"
						sizes="(min-width: 768px) 25vw, 72vw"
					/>
				</div>
			</li>
		{/each}
	</ul>
</section>
