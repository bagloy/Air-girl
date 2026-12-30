import { useEffect, useRef, useState } from "react"
import { useCanvas } from "../../globalContext/canvas"
import playerSprite from "./playerSprite"
import { useIsScaled } from "../../globalContext/isScaled"
import { PlayerRef } from "../../globalContext/playerRef"
import { useLoading } from "../../globalContext/loading"

const Player = ({ player_data }: { player_data: React.MutableRefObject<PlayerRef> }) => {
	const cvs = useCanvas().value
	const sprites_image = useRef<Record<string, HTMLImageElement>>({})
	const isScaled = useIsScaled().value
	const max_velocity = -20
	const velocity = useRef(max_velocity)
	const gravity_y = 0.2
	const loading = useLoading() 

	useEffect(() => {
		load_sprites()
		player_data.current.drawSprite = draw_sprite
		player_data.current.running = running
		player_data.current.jump = (deltatime:number) => jump(deltatime)
	}, [])

	useEffect(() => {
		if (!cvs || !isScaled) return;

		player_data.current.size = 100 + cvs.canvas.height * 0.03
		player_data.current.x = Math.round(cvs.canvas.width * 0.03)
		player_data.current.default_y = Math.round(cvs.canvas.height - (player_data.current.size - 4))
		player_data.current.y = player_data.current.default_y
	}, [isScaled])

	const load_sprites = async () => {
		const preload_sprites = ["stop", "run 1", "run 2", "fall 1", "fall 2", "jump 1", "jump 2"]

		if (!loading.player) return;

		try {
			const preloaded_sprites = await Promise.all(
				preload_sprites.map((pre_sprite) => {
					return new Promise<[string, HTMLImageElement]>((resolve, reject) => {
						const image = new Image()

						image.onload = () => {
							console.log(`${pre_sprite} was loaded`)
							resolve([pre_sprite.toLowerCase(), image])
						}

						image.onerror = (event) => {
							console.warn(`${pre_sprite} failed to load because: ${event}`)
							reject({ image: pre_sprite, reason: event })
						}

						image.src = playerSprite({ sprite: pre_sprite.toLowerCase() })
					})
				})
			)

			sprites_image.current = Object.fromEntries(preloaded_sprites)

			if (preloaded_sprites.length === preload_sprites.length) loading.setPlayer(false)
		} catch (err) {
			console.warn("Unexpected error", err)
		}
	}

	const draw_sprite = () => {
		const img = sprites_image.current[player_data.current.sprite.toLowerCase()]

		if (!cvs || !img) return;

		cvs.save()
		cvs.drawImage(img, player_data.current.x, player_data.current.y, player_data.current.size, player_data.current.size)
		cvs.restore()
	}

	const running = () => {
		switch (player_data.current.sprite) {
			case "run 2":
				player_data.current.sprite = "run 1"
				break;

			default:
				player_data.current.sprite = "run 2"
				break;
		}
	}

	const jump = (deltatime = 0) => {
		if (!player_data.current.isJumping) return;

		const velocity_main_value = +100 * deltatime

		velocity.current += (velocity_main_value - (gravity_y * deltatime) * (player_data.current.size * 0.3 + 1))

		player_data.current.y += velocity.current

		if (velocity.current < 2) {
			player_data.current.sprite = "jump 1"
		} else {
			player_data.current.sprite = "jump 2"
		}

		if (player_data.current.y > player_data.current.default_y) {
			player_data.current.y = player_data.current.default_y
			player_data.current.isJumping = false

			velocity.current = max_velocity
		}
	}

	return null
}

export default Player