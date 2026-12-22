<script lang="ts">
	import { formatKey, formatValue } from './utils';
	let { entries }: { entries: [string, unknown][] } = $props();
</script>

<dl>
	{#each entries as [key, value]}
		<div>
			<dt>{formatKey(key)}</dt>
			<dd>{formatValue(value)}</dd>
		</div>
	{/each}
</dl>

<style>
	dl {
		margin: 0;
		font-size: 13px;
	}
	div {
		display: grid;
		grid-template-columns: 38% 1fr;
		gap: 12px;
		padding: 5px 0;
		border-bottom: 1px solid hsl(var(--border));
	}
	div:last-child {
		border-bottom: 0;
	}
	dt {
		color: hsl(var(--muted-foreground));
	}
	dd {
		margin: 0;
		overflow-wrap: anywhere;
	}
</style>
