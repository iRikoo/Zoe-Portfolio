<script lang="ts">
	import type { Ratio, Shoot } from '#lib/content/shoots.ts';
	import PhotoMedia from './PhotoMedia.svelte';

	let { items }: { items: Shoot[] } = $props();

	let dialog = $state<HTMLDialogElement>();
	let index = $state(0);
	const current = $derived(items[index]);

	const aspect: Record<Ratio, string> = {
		tall: 'aspect-[2/3]',
		poster: 'aspect-[5/7]',
		cover: 'aspect-[4/5]',
		portrait: 'aspect-[3/4]',
		classic: 'aspect-[5/6]'
	};

	export function show(i: number) {
		index = i;
		dialog?.showModal();
	}

	function step(delta: number) {
		index = (index + delta + items.length) % items.length;
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') step(1);
		else if (e.key === 'ArrowLeft') step(-1);
	}
</script>

<dialog bind:this={dialog} class="modal" aria-label="Photo viewer" {onkeydown}>
	{#if current}
		<div
			class="modal-box flex h-svh max-h-none w-full max-w-none flex-col gap-4 rounded-none bg-base-100 p-5 sm:h-[92svh] sm:w-[min(92vw,68rem)] sm:rounded-box sm:p-6"
		>
			<div class="flex items-center justify-between text-[0.8125rem] text-muted">
				<p aria-live="polite">{index + 1} / {items.length}</p>
				<form method="dialog">
					<button class="btn btn-circle btn-ghost btn-sm" aria-label="Close viewer">
						<svg
							width="20"
							height="20"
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
				</form>
			</div>

			<div class="grid min-h-0 flex-1 place-items-center">
				{#key current.id}
					<PhotoMedia
						shoot={current}
						sizes="(min-width: 640px) 68rem, 100vw"
						eager
						parallax={false}
						class="{aspect[current.ratio]} h-full max-h-full max-w-full rounded-box"
					/>
				{/key}
			</div>

			<div class="flex items-center justify-between gap-4">
				<button
					type="button"
					class="btn btn-circle border-base-300 btn-outline btn-sm"
					aria-label="Previous photo"
					onclick={() => step(-1)}
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M15 6l-6 6 6 6" />
					</svg>
				</button>
				<div class="min-w-0 text-center">
					<p class="truncate font-serif text-[1.5rem] leading-tight">{current.title}</p>
					<p class="text-[0.8125rem] text-muted">{current.category}, {current.year}</p>
				</div>
				<button
					type="button"
					class="btn btn-circle border-base-300 btn-outline btn-sm"
					aria-label="Next photo"
					onclick={() => step(1)}
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M9 6l6 6-6 6" />
					</svg>
				</button>
			</div>
		</div>
	{/if}
	<form method="dialog" class="modal-backdrop bg-ink/70">
		<button tabindex="-1">Close</button>
	</form>
</dialog>
