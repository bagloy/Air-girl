import { useEffect, useRef } from "react"
import { useCanvas } from "../../globalContext/canvas"
import car from "/car 1.png"
import rock from "/rock.png"
import traffic_cone from "/traffic cone.png"

type ObstaclesRef = {
	moving: (deltatime: number) => void,
	generate_obstacle: () => void,
	draw_sprite: () => void,
	unluck_sprite: () => void
}

type ObstaclesOrder = {
	image: HTMLImageElement | null,
	x: number,
	name: string
}

type INDEXSPRITE = {
	name: string,
	width: number,
	height: number
}

const INDEX_SPRITE: INDEXSPRITE[] = [
	{
		name: "traffic cone",
		width: 50,
		height: 53
	},
	{
		name: "rock",
		width: 60,
		height: 75
	},
	{
		name: "car",
		width: 120,
		height: 50
	}
]

const Obstacles = ({ obstacles_data }: { obstacles_data: React.MutableRefObject<ObstaclesRef> }) => {
	const OBSTACLES = useRef<Record<string, HTMLImageElement>>({})
	const obstacles_order = useRef<ObstaclesOrder[]>([ ])
	const cvs = useCanvas().value
	const level = useRef(0)
	const max_level = INDEX_SPRITE.length - 1
	const speed = 450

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

		if (!cvs || !image) return;
		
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
		})
	}

	const moving = (deltatime: number) => {
		if (!cvs) return;

		obstacles_order.current = obstacles_order.current.filter((obstacle) => {
			obstacle.x -= deltatime * speed * (level.current * 0.3 + 1)

			if (obstacle.x >= -cvs.canvas.width) return obstacle
		})
	}

	const unlock_sprite = () => {
		if (level.current === max_level) return;

		level.current++
	}

	const draw_sprite = () => {
		if (!cvs) return;

		obstacles_order.current.forEach((obstacle) => {
			if (!obstacle.image) return;

			const obstacle_data = INDEX_SPRITE.find((sprite) => sprite.name === obstacle.name)

			if (!obstacle_data) return;

			cvs.drawImage(obstacle.image, obstacle.x, Math.round(cvs.canvas.height - obstacle_data.height + 2), obstacle_data.width,  obstacle_data.height)
		})
	}

	return null
}

export default Obstacles