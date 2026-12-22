<!-- Always-open article card for Ghost loader layers (mounted into a maplibre Popup) -->
<script lang="ts">
	import StoryContent from './popup/StoryContent.svelte';
	let { properties }: { properties: Record<string, any> } = $props();
</script>

<div class="story-card"><StoryContent {properties} compact /></div>

<style>
	.story-card {
		width: 180px;
	}
</style>
