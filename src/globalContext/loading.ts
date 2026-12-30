import { createContext, useContext } from "react"

type LoadingType = {
    player: boolean,
    setPlayer: (load: boolean) => void,
    wallpaper: boolean,
    setWallpaper: (load: boolean) => void,
    obstacles: boolean,
    setObstacles: (load: boolean) => void
}

const CreateLoading = createContext({} as LoadingType)
const useLoading = () => useContext(CreateLoading)

export { CreateLoading, useLoading }