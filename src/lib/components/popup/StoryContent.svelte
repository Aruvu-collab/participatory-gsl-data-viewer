<!-- Ghost article card, shared by the click popup and the auto-open story cards -->
<script lang="ts">
	let { properties, compact = false }: { properties: Record<string, any>; compact?: boolean } =
		$props();
	const p = properties;
	const img = $derived(
		compact && p.feature_image?.includes('/content/images/')
			? p.feature_image.replace('/content/images/', '/content/images/size/w400/')
			: p.feature_image
	);
	const date = $derived(
		p.published_at
			? new Date(p.published_at).toLocaleDateString(undefined, {
					year: 'numeric',
					month: 'short',
					day: 'numeric'
				})
			: ''
	);
</script>

<a class="story" class:compact href={p.url} target="_blank" rel="noopener">
	{#if img}<img src={img} alt="" />{/if}
	<div class="body">
		<h3>{p.title}</h3>
		{#if !compact}
			{#if date}<div class="muted">{date}</div>{/if}
			{#if p.excerpt}<p>{p.excerpt}</p>{/if}
			<span class="link">Read on Untold.Town →</span>
		{/if}
	</div>
</a>

<style>
	.story {
		display: flex;
		flex-direction: column;
		color: hsl(var(--foreground));
		text-decoration: none;
	}
	img {
		width: 100%;
		height: 160px;
		object-fit: cover;
	}
	.compact img {
		height: 70px;
	}
	.body {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 10px 12px 12px;
	}
	h3 {
		margin: 0;
		font-size: 14px;
		font-weight: 600;
		line-height: 1.3;
	}
	.compact .body {
		padding: 6px 8px 8px;
	}
	.compact h3 {
		font-size: 11px;
		display: -webkit-box;
		-webkit-line-clamp: 4;
		line-clamp: 4;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.muted {
		font-size: 12px;
		color: hsl(var(--muted-foreground));
	}
	p {
		margin: 0;
		font-size: 13px;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.link {
		font-size: 13px;
		font-weight: 500;
	}
	.story:hover h3,
	.story:hover .link {
		text-decoration: underline;
	}
</style>
