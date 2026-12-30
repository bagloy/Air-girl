import {createContext,useContext} from "react"

type CreateCanvasType = {
    value: CanvasRenderingContext2D | null
}

const CreateCanvas = createContext({} as CreateCanvasType)
const useCanvas = () => useContext(CreateCanvas)

export { CreateCanvas, useCanvas}