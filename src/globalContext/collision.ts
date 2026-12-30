import {createContext,useContext} from "react"

type CreateCollisionType = {
    value: boolean,
    setValue: (new_value:boolean) => void
}

const CreateCollision = createContext({} as CreateCollisionType)
const useCollision = () => useContext(CreateCollision)

export { CreateCollision, useCollision}