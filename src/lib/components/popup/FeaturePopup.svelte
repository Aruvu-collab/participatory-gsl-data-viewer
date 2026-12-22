<!-- Content of the feature click popup / mobile drawer -->
<script lang="ts">
	import StoryContent from './StoryContent.svelte';
	import PropertyList from './PropertyList.svelte';
	import ImageStrip from './ImageStrip.svelte';
	import Lightbox from './Lightbox.svelte';
	import { formatKey, imageUrl } from './utils';

	let { feature }: { feature: any } = $props();
	const attrs: Record<string, any> = $derived(feature?.properties ?? {});
	const shown = $derived(
		Object.entries(attrs).filter(([k, v]) => !k.startsWith('_') && v != null && v !== '')
	);
	const isStory = $derived(!!(attrs.url && attrs.title));
	const images = $derived(
		shown
			.filter(([, v]) => String(v).toLowerCase().includes('dcim/'))
			.map(([k, v]) => ({ src: imageUrl(String(v)), label: formatKey(k) }))
	);
	const rows = $derived(shown.filter(([, v]) => !String(v).toLowerCase().includes('dcim/')));
	const title = $derived(
		rows.find(([k]) => k.toLowerCase().includes('name'))?.[1] ?? 'Feature'
	);
	const coords = $derived(
		feature?.geometry?.type === 'Point'
			? [...feature.geometry.coordinates].reverse().map((n: number) => n.toFixed(5)).join(', ')
			: ''
	);
	let open = $state<number | null>(null);
</script>

{#if isStory}
	<StoryContent properties={attrs} />
{:else}
	<div class="feature">
		<header>
			<h3>{title}</h3>
			{#if coords}<div class="coords">{coords}</div>{/if}
		</header>
		{#if images.length}<ImageStrip {images} onopen={(i) => (open = i)} />{/if}
		{#if rows.length}<PropertyList entries={rows} />{/if}
	</div>
	<Lightbox {images} bind:index={open} />
{/if}

<style>
	.feature {
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 12px;
		color: hsl(var(--foreground));
	}
	.feature > :global(*) {
		flex-shrink: 0;
	}
	h3 {
		margin: 0;
		font-size: 15px;
		font-weight: 600;
		padding-right: 20px;
	}
	.coords {
		font-size: 12px;
		color: hsl(var(--muted-foreground));
	}
</style>
