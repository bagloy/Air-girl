import { createContext, useContext } from "react"

type IsScaled = {
    value: boolean
}

const CreateIsScaled = createContext({} as IsScaled)
const useIsScaled = () => useContext(CreateIsScaled)

export { CreateIsScaled, useIsScaled }