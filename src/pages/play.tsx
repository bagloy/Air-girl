import { CreateObstaclesOrder, ObstaclesOrder } from "../globalContext/obstaclesOrder"
import { CreateCollision } from "../globalContext/collision"
import { CreateIsScaled } from "../globalContext/isScaled"
import BestScore from "../elements/bestScore/highScore"
import { CreateCanvas } from "../globalContext/canvas"
import { useLoading } from "../globalContext/loading"
import { useRef, useEffect, useState } from "react"
import GameOver from "../elements/reset/gameOver"
import GameLogic from "../elements/GameLogic"
import Score from "../elements/time/score"
import Halt from "../elements/pause/halt"
import Load from "../elements/load/Load"
import "../css/play.css"

const Play = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [canvas, setCanvas] = useState<CanvasRenderingContext2D | null>(null)
    const [size_edit, setSize_edit] = useState(false)
    const [collision, setCollision] = useState(false)
    const obstaclesOrder = useRef<ObstaclesOrder[]>([])
    const loading = useLoading()

    useEffect(() => {
        if (!canvasRef.current) return;

        setCanvas(canvasRef.current.getContext("2d"))

        const observer = new ResizeObserver((entries) => {
            const entry = entries[0]

            if (!entry || !canvasRef.current) return;

            const dpr = window.devicePixelRatio || 1
            const width = entry.devicePixelContentBoxSize ? entry.devicePixelContentBoxSize[0].inlineSize : Math.round(entry.contentRect.width * dpr)
            const height = entry.devicePixelContentBoxSize ? entry.devicePixelContentBoxSize[0].blockSize : Math.round(entry.contentRect.height * dpr)

            canvasRef.current.width = width
            canvasRef.current.height = height

            setSize_edit(true)
        })

        try {
            observer.observe(canvasRef.current, { box: "device-pixel-content-box" })
        } catch (err) {
            observer.observe(canvasRef.current)
        }

        return () => observer.disconnect()
    }, [])

    const isLoading = () => {
        if (
            loading.player ||
            loading.obstacles ||
            loading.wallpaper
        )   return true
        else return false
    }

    return (
        <div className="play_area">
            {
                isLoading() ? <Load/> : null
            }
            <CreateCollision.Provider value={{ value: collision, setValue: setCollision }}>
                <div className="score_area">
                    <BestScore />
                    <Halt />
                    <Score />
                </div>

                <CreateCanvas.Provider value={{ value: canvas }}>
                    <CreateObstaclesOrder.Provider value={obstaclesOrder}>
                        <GameOver />
                        <canvas ref={canvasRef} className="canvas">This browser doesn't support canvas</canvas>

                        {canvas &&
                            <CreateIsScaled.Provider value={{ value: size_edit }}>
                                <GameLogic />
                            </CreateIsScaled.Provider>
                        }
                    </CreateObstaclesOrder.Provider>
                </CreateCanvas.Provider>
            </CreateCollision.Provider>

            <div className="ground"></div>
        </div>
    )
}

export default Play