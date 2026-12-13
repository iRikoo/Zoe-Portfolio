<script lang="ts">
	import { model } from '#lib/content/model.ts';
	import Hero from '#lib/components/Hero.svelte';
	import About from '#lib/components/About.svelte';
	import SkillList from '#lib/components/SkillList.svelte';
	import ShootStrip from '#lib/components/ShootStrip.svelte';

	const description = `${model.name}, ${model.role}, based in ${model.city}. Portfolio, measurements and booking.`;

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: model.name,
		jobTitle: model.role,
		address: { '@type': 'PostalAddress', addressLocality: model.city },
		email: `mailto:${model.contact.email}`,
		affiliation: { '@type': 'CollegeOrUniversity', name: model.role },
		sameAs: model.socials.map((s) => s.href)
	};
	const jsonLdTag = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</${'script'}>`;
</script>

<svelte:head>
	<title>{model.name}: {model.role}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content="{model.name}: {model.role}" />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="profile" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html jsonLdTag}
</svelte:head>

<Hero />
<About />
<SkillList />
<ShootStrip />
