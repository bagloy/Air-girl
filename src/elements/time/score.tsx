import { useCollision } from "../../globalContext/collision"
import { useLoading } from "../../globalContext/loading"
import { useScore } from "../../globalContext/score"
import { usePause } from "../../globalContext/pause"
import { useEffect } from "react"
import "../../css/score.css"

const Score = () => {
    const collsion = useCollision().value
    const loading = useLoading()
    const score = useScore()
    const pause = usePause()

    useEffect(() => {
        if (pause.active || 
            collsion ||
            loading.player ||
            loading.obstacles ||
            loading.wallpaper
        ) return;
        
        let time = setTimeout(() => {
            score.setPits(++score.pits)
        }, 1000 * 1.5)

        return () => clearTimeout(time)
    }, [score.pits, pause.active, collsion, loading])

    return (
        <p id="score" translate="no">Score: {
            score.pits
        }</p>
    )
}

export default Score