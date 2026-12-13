<script lang="ts">
	import { reveal } from '#lib/actions/reveal.ts';
	import { bookingHref, credit, model } from '#lib/content/model.ts';

	const year = new Date().getFullYear();
</script>

<!-- Always black (fixed ink, not a theme colour) -->
<footer
	id="contact"
	class="border-t border-white/10 bg-ink text-paper selection:bg-paper selection:text-ink"
>
	<div class="wrap pt-14 pb-7 md:pt-20">
		<!-- The headline gets the full width; the button and the details share one row under it -->
		<div use:reveal>
			<h2 class="text-[0.8125rem] font-medium text-ash">Contact</h2>
			<p
				class="mt-4 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] font-light tracking-[-0.02em]"
			>
				Let’s work together.
			</p>

			<div
				class="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 text-[0.9375rem] sm:grid-cols-3 md:mt-12 lg:grid-cols-4"
			>
				<div class="col-span-2 sm:col-span-3 lg:col-span-1">
					<a
						href={bookingHref}
						class="btn h-12 rounded-full border-0 bg-paper px-8 text-[0.875rem] font-medium text-ink shadow-none hover:bg-white max-sm:w-full"
					>
						Email {model.firstName}
					</a>
				</div>
				<div>
					<h3 class="text-[0.8125rem] text-ash">Based in</h3>
					<p class="mt-2">{model.city}</p>
					<p class="text-paper/70">Philippines</p>
				</div>
				<div class="max-sm:col-span-2 max-sm:row-start-3">
					<h3 class="text-[0.8125rem] text-ash">Contact</h3>
					<p class="mt-2">
						<a href="mailto:{model.contact.email}" class="link-line">{model.contact.email}</a>
					</p>
				</div>
				<div>
					<h3 class="text-[0.8125rem] text-ash">Social</h3>
					<ul class="mt-2">
						{#each model.socials as s (s.label)}
							<li>
								<a href={s.href} class="link-line" target="_blank" rel="noopener noreferrer">
									{s.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>

		<div
			class="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-[0.8125rem] text-ash md:mt-16"
		>
			<p>© {year} {credit.name}</p>
			<a href="#top" class="link-line">Back to top</a>
		</div>
	</div>
</footer>
