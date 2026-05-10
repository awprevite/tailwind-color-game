import colors from 'tailwindcss/colors';

export const getColorHex = (color: string, shade: string) => {
	const colorPalette = colors[color as keyof typeof colors] as any;
	return colorPalette?.[shade] || '#FF0000';
}