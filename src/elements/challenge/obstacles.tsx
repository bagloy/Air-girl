import { useEffect, useRef } from "react"
import { useCanvas } from "../../globalContext/canvas"
import car from "/car 1.png"
import rock from "/rock.png"
import traffic_cone from "/traffic cone.png"
import { useCollision } from "../../globalContext/collision"
import { useGameOver } from "../../globalContext/gameover"
import { useObstaclesOrder } from "../../globalContext/obstaclesOrder"

type ObstaclesRef = {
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

type INDEXSPRITE = {
	name: string,
	width: number,
	height: number,
	real_width: number,
	real_height: number
}

const INDEX_SPRITE: INDEXSPRITE[] = [
	{
		name: "traffic cone",
		width: 50,
		height: 53,
		real_width: 0.55,
		real_height: 0.65 
	},
	{
		name: "rock",
		width: 60,
		height: 75,
		real_width: 0.70,
		real_height: 0.75 
	},
	{
		name: "car",
		width: 120,
		height: 50,
		real_width: 0.85,
		real_height: 0.75 
	}
]

const Obstacles = ({ obstacles_data }: { obstacles_data: React.MutableRefObject<ObstaclesRef> }) => {
	const OBSTACLES = useRef<Record<string, HTMLImageElement>>({})
	const obstacles_order = useObstaclesOrder()
	const cvs = useCanvas().value
	const level = useRef(0)
	const max_level = INDEX_SPRITE.length - 1
	const speed = 450
	const collision = useCollision()
	const gameover = useGameOver()

	useEffect(() => {
		load_sprites()
	}, [])

	useEffect(() => {
		obstacles_data.current.draw_sprite = draw_sprite
		obstacles_data.current.moving = (deltatime) => moving(deltatime) 
		obstacles_data.current.generate_obstacle = generate_obstacle
		obstacles_data.current.unluck_sprite = unlock_sprite
	}, [cvs])

	const load_sprites = async () => {
		const preload_obstacles = [traffic_cone, rock, car]

		try {
			const preloaded_obstacles = await Promise.all(
				preload_obstacles.map((pre_obstacle, index) => {
					return new Promise<[string, HTMLImageElement]>((resolve, reject) => {
						const image = new Image()

						image.onload = () => {
							console.log(`${pre_obstacle} was loaded`)
							resolve([INDEX_SPRITE[index].name.toLowerCase(), image])
						}

						image.onerror = (event) => {
							console.warn(`${pre_obstacle} failed to load because: ${event}`)
							reject({ image: pre_obstacle, reason: event })
						}

						image.src = pre_obstacle
					})
				})
			)

			OBSTACLES.current = Object.fromEntries(preloaded_obstacles)
		} catch (err) {
			console.warn("Unexpected error", err)
		}
	}

	const random_sprite = () => {
		const random_sprite_index = Math.floor(Math.random() * (INDEX_SPRITE.length - (max_level - level.current)))
		const index_in_sprite = INDEX_SPRITE[random_sprite_index]

		return index_in_sprite
	}

	const generate_obstacle = () => {
		const sprite = random_sprite()
		const image = OBSTACLES.current[sprite.name]

		if (!cvs || !image || !obstacles_order) return;
		
		let default_x = cvs.canvas.width + sprite.width

		if (obstacles_order.current.length !== 0) {
			const last_item = obstacles_order.current[obstacles_order.current.length-1]
			const last_obstacle = INDEX_SPRITE.find((sprite) => sprite.name === last_item.name)

			if (last_obstacle === undefined) return;
			
			const minimum_gap = 300 * (level.current * 0.2 + 1)
			default_x = Math.max(default_x, last_item.x + last_obstacle.width + minimum_gap)
		}

		obstacles_order.current.push({
			name: sprite.name,
			x: default_x,
			image: OBSTACLES.current[sprite.name],
			y: Math.round(cvs.canvas.height - sprite.height + 2)
		})
	}

	const moving = (deltatime: number) => {
		if (!cvs || !obstacles_order) return;

		obstacles_order.current = obstacles_order.current.filter((obstacle) => {
			obstacle.x -= deltatime * speed * (level.current * 0.3 + 1)

			check_collision(obstacle.x, obstacle.y, obstacle.name)

			if (obstacle.x >= -cvs.canvas.width) return obstacle
		})
	}

	const unlock_sprite = () => {
		if (level.current === max_level) return;

		level.current++
	}

	const check_collision = (obstacle_x: number, obstacle_y: number, obstacle_name: string) => {
		if (!cvs) return;

		const obstacle = INDEX_SPRITE.find((sprite) => sprite.name === obstacle_name)

		if (obstacle === undefined) return;

		const player = obstacles_data.current.player
		
		if ((player.height * 0.65) + player.y >= obstacle_y &&
			(player.width * 0.40) + player.x >= obstacle_x &&
			(obstacle.height * obstacle.real_height) + obstacle_y >= player.y &&
			(obstacle.width * obstacle.real_width) + obstacle_x >= player.x
		) {
			collision.setValue(true)

			setTimeout(() => {
				gameover.setActive(true)
			}, 100)
		}
	}

	const draw_sprite = () => {
		if (!cvs || !obstacles_order) return;

		obstacles_order.current.forEach((obstacle) => {
			if (!obstacle.image) return;

			const obstacle_data = INDEX_SPRITE.find((sprite) => sprite.name === obstacle.name)

			if (!obstacle_data) return;

			cvs.drawImage(obstacle.image, obstacle.x, obstacle.y, obstacle_data.width,  obstacle_data.height)
		})
	}

	return null
}

export default Obstacles