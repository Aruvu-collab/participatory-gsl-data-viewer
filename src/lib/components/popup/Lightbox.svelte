<!-- Full-screen image viewer. index = null means closed. Plain overlay moved to <body>
     (maplibre popups are transformed, which would break position: fixed). -->
<script lang="ts">
	let {
		images,
		index = $bindable(null)
	}: { images: { src: string; label: string }[]; index: number | null } = $props();

	const current = $derived(index != null ? images[index] : null);
	const close = () => (index = null);
	const step = (d: number) => (index = (index! + d + images.length) % images.length);

	function portal(node: HTMLElement) {
		document.body.appendChild(node);
		return { destroy: () => node.remove() };
	}
	function onkey(e: KeyboardEvent) {
		if (index == null) return;
		if (e.key === 'Escape') close();
		else if (images.length > 1 && e.key === 'ArrowLeft') step(-1);
		else if (images.length > 1 && e.key === 'ArrowRight') step(1);
	}
</script>

<svelte:window onkeydown={onkey} />

{#if current}
	<div class="lightbox" use:portal role="dialog" aria-modal="true" aria-label={current.label}>
		<button class="backdrop" aria-label="Close" onclick={close}></button>
		<img src={current.src} alt={current.label} />
		<div class="caption">
			{current.label}{images.length > 1 ? ` · ${index! + 1}/${images.length}` : ''}
		</div>
		<button class="btn close" aria-label="Close" onclick={close}>×</button>
		{#if images.length > 1}
			<button class="btn prev" aria-label="Previous" onclick={() => step(-1)}>‹</button>
			<button class="btn next" aria-label="Next" onclick={() => step(1)}>›</button>
		{/if}
	</div>
{/if}

<style>
	.lightbox {
		position: fixed;
		inset: 0;
		z-index: 2000;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8px;
	}
	.backdrop {
		position: absolute;
		inset: 0;
		border: 0;
		background: rgb(0 0 0 / 0.85);
		cursor: zoom-out;
	}
	img {
		position: relative;
		max-width: 92vw;
		max-height: 85vh;
		object-fit: contain;
		border-radius: var(--radius);
	}
	.caption {
		position: relative;
		color: #fff;
		font-size: 13px;
	}
	.btn {
		position: absolute;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		border: 0;
		background: rgb(255 255 255 / 0.9);
		color: #111;
		font-size: 24px;
		line-height: 1;
		cursor: pointer;
	}
	.btn:hover {
		background: #fff;
	}
	.close {
		top: 16px;
		right: 16px;
	}
	.prev {
		left: 16px;
		top: 50%;
	}
	.next {
		right: 16px;
		top: 50%;
	}
</style>
