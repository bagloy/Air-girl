import { useGameOver } from "../../globalContext/gameover"
import { useScore } from "../../globalContext/score"
import { useCollision } from "../../globalContext/collision"
import { useObstaclesOrder } from "../../globalContext/obstaclesOrder"
import { usePause } from "../../globalContext/pause"
import "../../css/gameOver.css"

const GameOver = () => {
	const pause = usePause()
	const score = useScore()
	const gameover = useGameOver()
	const collision = useCollision()
	const obstacles_order = useObstaclesOrder()

	const reset = () => {
		try {
			let LS = localStorage.getItem("bestScore")

			if (LS === null) 
				localStorage.setItem("bestScore", JSON.stringify(score.pits))
			else {
				if (JSON.parse(LS) < score.pits)
					localStorage.setItem("bestScore", JSON.stringify(score.pits))
			}
		} catch (err) {
			console.warn("Unexpected error occur while was saving the score. Reason:", err)
		}

		score.setPits(0)
		collision.setValue(false)
		gameover.setActive(false)
		if (obstacles_order) obstacles_order.current = []
		if (pause.active) pause.setActive(false)
	}

	return (
		<button
			id="button-gameover"
			className="gameover"
			hidden={!gameover.active}
			onClick={reset}
			lang="pt-BR"
		>
			Tente de novo
		</button>
	)
}

export default GameOver