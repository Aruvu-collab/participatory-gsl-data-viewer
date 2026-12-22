export const imageUrl = (filename: string) =>
	`https://minio.livinglabs.network/pgsl-site/DCIM/${filename.replace('DCIM/', '')}`;

export const formatKey = (key: string) =>
	key.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

export const formatValue = (v: unknown) =>
	typeof v === 'number' ? (Number.isInteger(v) ? String(v) : v.toFixed(4)) : String(v);
