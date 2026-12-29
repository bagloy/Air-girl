import { useEffect, useState } from "react"
import "../../css/bestScore.css"

const BestScore = () => {
	const [score, setScore] = useState(0) 

	useEffect(() => {
		let LS = localStorage.getItem("bestScore")

		const check_best_score = setInterval(() => {
			if (LS != undefined)
				setScore(Number(JSON.parse(LS)))
		}, 1000)

		return () => clearInterval(check_best_score)
	}, [localStorage.getItem("bestScore")])

	return (
		<p
			id="bestScore"
			translate="no">
			bestScore: {score}
		</p>
	)
}

export default BestScore