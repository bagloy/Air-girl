import { useEffect, useRef } from "react"
import { useCanvas } from "../../globalContext/canvas"
import car from "/car 1.png"
import rock from "/rock.png"
import traffic_cone from "/traffic cone.png"
import { useCollision } from "../../globalContext/collision"
import { useGameOver } from "../../globalContext/gameover"
import { useObstaclesOrder } from "../../globalContext/obstaclesOrder"
import INDEX_SPRITE from "./INDEX_SPRITE"
import { useLoading } from "../../globalContext/loading"
import { ObstaclesRef } from "../../globalContext/obstaclesRef"
import { useLevel } from "../../globalContext/level"

const Obstacles = ({ obstacles_data }: { obstacles_data: React.MutableRefObject<ObstaclesRef> }) => {
	const OBSTACLES = useRef<Record<string, HTMLImageElement>>({})
	const obstacles_order = useObstaclesOrder()
	const cvs = useCanvas().value
	const level = useLevel()
	const max_level = INDEX_SPRITE.length - 1
	const speed = 450
	const collision = useCollision()
	const gameover = useGameOver()
	const loading = useLoading()

	useEffect(() => {
		load_sprites()
	}, [])

	useEffect(() => {
		obstacles_data.current.draw_sprite = draw_sprite
		obstacles_data.current.moving = (deltatime) => moving(deltatime) 
		obstacles_data.current.generate_obstacle = generate_obstacle
		obstacles_data.current.unlock_sprite = unlock_sprite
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

			if (preloaded_obstacles.length === preload_obstacles.length) loading.setObstacles(false)
		} catch (err) {
			console.warn("Unexpected error", err)
		}
	}

	const random_sprite = () => {
		if (!level) return INDEX_SPRITE[0];
		
		const random_sprite_index = Math.floor(Math.random() * (INDEX_SPRITE.length - (max_level - Math.round(level.current))))
		const index_in_sprite = INDEX_SPRITE[random_sprite_index]

		return index_in_sprite
	}

	const generate_obstacle = () => {
		if (!level) return;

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

		const height = sprite.width + (cvs.canvas.width * 0.016)

		obstacles_order.current.push({
			name: sprite.name,
			x: default_x,
			image: OBSTACLES.current[sprite.name],
			width: sprite.width + (cvs.canvas.width * 0.016),
			height: height,
			y: Math.round(cvs.canvas.height - height + 2)
		})
	}

	const moving = (deltatime: number) => {
		if (!cvs || !obstacles_order || !level) return;

		obstacles_order.current = obstacles_order.current.filter((obstacle) => {
			obstacle.x -= deltatime * speed * (level.current * 0.3 + 1)

			check_collision(obstacle.x, obstacle.y, obstacle.name, obstacle.width, obstacle.height)

			if (obstacle.x >= -cvs.canvas.width) return obstacle
		})
	}

	const unlock_sprite = () => {
		if (!level) return;

		if (level.current >= max_level) {
			level.current = max_level
			return
		}

		level.current+=0.15
	}

	const check_collision = (obstacle_x: number, obstacle_y: number, obstacle_name: string, obstacle_width: number, obstacle_height: number) => {
		if (!cvs || !level) return;

		const obstacle = INDEX_SPRITE.find((sprite) => sprite.name === obstacle_name)

		if (obstacle === undefined) return;

		const player = obstacles_data.current.player
		
		if ((player.height * 0.65) + player.y >= obstacle_y &&
			(player.width * 0.40) + player.x >= obstacle_x &&
			(obstacle_height * obstacle.real_height) + obstacle_y >= player.y &&
			(obstacle_width * obstacle.real_width) + obstacle_x >= player.x
		) {
			collision.setValue(true)
			level.current = 0

			setTimeout(() => {
				gameover.setActive(true)
			}, 100)
		}
	}

	const draw_sprite = () => {
		if (!cvs || !obstacles_order) return;

		obstacles_order.current.forEach((obstacle) => {
			if (!obstacle.image) return;

			cvs.drawImage(obstacle.image, obstacle.x, obstacle.y, obstacle.width,  obstacle.height)
		})
	}

	return null
}

export default Obstacles