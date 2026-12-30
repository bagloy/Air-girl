export type PlayerRef = {
	x: number,
	y: number,
	default_y: number,
	sprite: string,
	isJumping: boolean,
	size: number,
	drawSprite: () => void,
	running: () => void,
	jump: (deltatime:number) => void
}