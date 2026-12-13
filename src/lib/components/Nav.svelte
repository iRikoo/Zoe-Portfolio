<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { model } from '#lib/content/model.ts';

	const links = [
		{ href: '/#about', label: 'About' },
		{ href: '/#skills', label: 'Skills' },
		{ href: '/portfolio', label: 'Portfolio' },
		{ href: '/#contact', label: 'Contact' }
	];

	let menuOpen = $state(false);
	let closeButton = $state<HTMLButtonElement>();
	let menuButton = $state<HTMLButtonElement>();

	afterNavigate(() => (menuOpen = false));

	$effect(() => {
		document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
		if (menuOpen) closeButton?.focus();
	});

	function close() {
		menuOpen = false;
		menuButton?.focus();
	}

	const isCurrent = (href: string) => page.url.pathname === href;

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && menuOpen) close();
	}
</script>

<svelte:window {onkeydown} />

<header class="sticky top-0 z-40 border-b border-base-300/70 bg-base-100/85 backdrop-blur-md">
	<span
		class="scroll-progress absolute inset-x-0 -bottom-px h-px bg-base-content"
		aria-hidden="true"
	></span>
	<nav class="wrap flex h-16 items-center justify-between md:h-20" aria-label="Main">
		<a href="/" class="font-serif text-[1.625rem] leading-none tracking-[-0.01em]">
			{model.firstName}
		</a>

		<div class="flex items-center gap-1 md:gap-10">
			<ul class="hidden items-center gap-10 text-[0.8125rem] font-medium md:flex">
				{#each links as link (link.href)}
					<li>
						<a
							href={link.href}
							class="link-line"
							aria-current={isCurrent(link.href) ? 'page' : undefined}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
			<button
				bind:this={menuButton}
				type="button"
				class="btn btn-circle btn-ghost btn-sm md:hidden"
				aria-expanded={menuOpen}
				aria-controls="mobile-menu"
				aria-label="Open menu"
				onclick={() => (menuOpen = true)}
			>
				<svg
					width="22"
					height="22"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					aria-hidden="true"
				>
					<path d="M4 8h16M4 16h16" />
				</svg>
			</button>
		</div>
	</nav>
</header>

{#if menuOpen}
	<div
		id="mobile-menu"
		class="fixed inset-0 z-50 flex flex-col bg-base-100 md:hidden"
		role="dialog"
		aria-modal="true"
		aria-label="Menu"
	>
		<div class="wrap flex h-16 items-center justify-between border-b border-base-300/70">
			<a href="/" class="font-serif text-[1.625rem] leading-none">{model.firstName}</a>
			<button
				bind:this={closeButton}
				type="button"
				class="btn btn-circle btn-ghost btn-sm"
				aria-label="Close menu"
				onclick={close}
			>
				<svg
					width="22"
					height="22"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					aria-hidden="true"
				>
					<path d="M6 6l12 12M18 6L6 18" />
				</svg>
			</button>
		</div>
		<ul class="wrap mt-6">
			{#each links as link (link.href)}
				<li class="border-b border-base-300">
					<a
						href={link.href}
						class="block py-5 font-serif text-[2.75rem] leading-none font-light"
						aria-current={isCurrent(link.href) ? 'page' : undefined}
						onclick={() => (menuOpen = false)}
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
		<div class="wrap mt-auto pb-10 text-sm text-muted">
			<a href="mailto:{model.contact.email}" class="link-line">{model.contact.email}</a>
		</div>
	</div>
{/if}
