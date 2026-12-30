import { CreateGameOver } from './globalContext/gameover'
import { CreateLoading } from './globalContext/loading'
import { CreatePause } from './globalContext/pause'
import { CreateScore } from './globalContext/score'
import { RouterProvider } from 'react-router-dom'
import { useState } from 'react'
import router from './router'

function Game() {
  const [score, setScore] = useState<number>(0)
  const [pause, setPause] = useState<boolean>(false)
  const [player_loading, setPlayer_loading] = useState(true)
  const [obstacles_loading, setObstacles_loading] = useState(true)
  const [wallpaper_loading, setWallpaper_loading] = useState(true)
  const [gameover, setGameover] = useState(false)

  return (
    <CreateGameOver.Provider value={{
      active: gameover,
      setActive: setGameover
    }}>
      <CreateScore.Provider value={{
        pits: score,
        setPits: setScore
      }}>
        <CreatePause.Provider value={{
          active: pause,
          setActive: setPause
        }}>
          <CreateLoading.Provider value={{
            player: player_loading,
            setPlayer: setPlayer_loading,
            obstacles: obstacles_loading,
            setObstacles: setObstacles_loading,
            wallpaper: wallpaper_loading,
            setWallpaper: setWallpaper_loading
          }}>

            <RouterProvider router={router} />
          </CreateLoading.Provider>
        </CreatePause.Provider>
      </CreateScore.Provider>
    </CreateGameOver.Provider>
  )
}

export default Game