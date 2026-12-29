import { createContext, useContext } from "react";

export type ObstaclesOrder = {
	image: HTMLImageElement | null,
	x: number,
	y: number,
	name: string
}

const CreateObstaclesOrder = createContext<React.MutableRefObject<ObstaclesOrder[]> | null>(null)
const useObstaclesOrder = () => useContext(CreateObstaclesOrder)

export { CreateObstaclesOrder, useObstaclesOrder }