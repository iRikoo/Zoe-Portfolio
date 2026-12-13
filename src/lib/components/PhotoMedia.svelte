<script lang="ts">
	import type { Shoot } from '#lib/content/shoots.ts';

	let {
		shoot,
		sizes = '100vw',
		eager = false,
		parallax = true,
		class: className = ''
	}: {
		shoot: Shoot;
		sizes?: string;
		eager?: boolean;
		parallax?: boolean;
		class?: string;
	} = $props();

	// Each placeholder gets its own light angle, so the grid doesn't look stamped out.
	const lights = [
		{ angle: 172, lx: 28, ly: 16 },
		{ angle: 190, lx: 72, ly: 22 },
		{ angle: 160, lx: 50, ly: 10 },
		{ angle: 200, lx: 20, ly: 30 },
		{ angle: 180, lx: 80, ly: 14 }
	];
	const light = $derived(
		lights[[...shoot.id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % lights.length]
	);
</script>

<div class={['relative overflow-hidden bg-neutral', className]}>
	{#if shoot.image}
		<enhanced:img
			src={shoot.image}
			alt={shoot.alt}
			{sizes}
			loading={eager ? 'eager' : 'lazy'}
			fetchpriority={eager ? 'high' : 'auto'}
			style:object-position={shoot.focus}
			class={['absolute inset-0 h-full w-full object-cover', parallax && 'parallax-media']}
		/>
	{:else}
		<div
			class={['photo-ph', parallax && 'parallax-media']}
			role="img"
			aria-label={shoot.alt}
			style:--angle="{light.angle}deg"
			style:--lx="{light.lx}%"
			style:--ly="{light.ly}%"
		></div>
	{/if}
</div>
