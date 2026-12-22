<script lang="ts">
	let {
		images,
		onopen
	}: { images: { src: string; label: string }[]; onopen: (i: number) => void } = $props();
	let failed = $state<Set<number>>(new Set());
</script>

<div class="strip">
	{#each images as img, i}
		{#if !failed.has(i)}
			<button type="button" title={img.label} onclick={() => onopen(i)}>
				<img
					src={img.src}
					alt={img.label}
					loading="lazy"
					onerror={() => (failed = new Set(failed).add(i))}
				/>
				<span>{img.label}</span>
			</button>
		{/if}
	{/each}
</div>

<style>
	.strip {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 6px;
	}
	button {
		position: relative;
		padding: 0;
		border: 1px solid hsl(var(--border));
		border-radius: calc(var(--radius) - 2px);
		overflow: hidden;
		background: hsl(var(--muted));
		cursor: pointer;
		aspect-ratio: 1;
	}
	/* first visible image runs full width */
	button:first-child {
		grid-column: 1 / -1;
		aspect-ratio: 16 / 9;
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	span {
		position: absolute;
		inset: auto 0 0 0;
		padding: 2px 4px;
		font-size: 10px;
		text-align: left;
		background: rgb(255 255 255 / 0.9);
		color: hsl(var(--foreground));
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
