export type ObstaclesRef = {
	moving: (deltatime: number) => void,
	generate_obstacle: () => void,
	draw_sprite: () => void,
	unlock_sprite: () => void,
	player: {
		x: number,
		y: number,
		width: number,
		height: number
	}
}