import { useScore } from "../../globalContext/score"
import { usePause } from "../../globalContext/pause"
import { useEffect } from "react"
import { useCollision } from "../../globalContext/collision"
import "../../css/score.css"

const Score = () => {
    const score = useScore()
    const pause = usePause()
    const collsion = useCollision().value

    useEffect(() => {
        if (pause.active || collsion) return;
        
        let time = setTimeout(() => {
            score.setPits(++score.pits)
        }, 1000 * 1.5)

        return () => clearTimeout(time)
    }, [score.pits, pause.active, collsion])

    return (
        <p id="score" translate="no">Score: {
            score.pits
        }</p>
    )
}

export default Score