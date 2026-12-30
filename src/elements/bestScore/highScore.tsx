import { useEffect, useState } from "react"
import "../../css/bestScore.css"

const BestScore = () => {
	const [score, setScore] = useState<number>((() => {
		try {
			let LS = localStorage.getItem("bestScore")

			return LS !== null ? Number(JSON.parse(LS)) : 0
		} catch (err) {
			return 0
		}
	})()) 

	useEffect(() => {
		const check_best_score_timer = setInterval(check_best_score, 1000)

		return () => clearInterval(check_best_score_timer)
	}, [])

	const check_best_score = () => {
		try {
			let LS = localStorage.getItem("bestScore")

			if (LS != undefined) setScore(Number(JSON.parse(LS)))
		} catch (err) {
			console.warn("Unexpected error appear while was trying check best score, reason:", err)
			return 0
		}
	}

	return (
		<p
			id="bestScore"
			>
			best score: {score}
		</p>
	)
}

export default BestScore