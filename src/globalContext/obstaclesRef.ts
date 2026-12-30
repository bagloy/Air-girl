export type ObstaclesRef = {
	moving: (deltatime: number) => void,
	generate_obstacle: () => void,
	draw_sprite: () => void,
	unluck_sprite: () => void,
	player: {
		x: number,
		y: number,
		width: number,
		height: number
	}
}