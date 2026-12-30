import { createContext, useContext } from "react";

const CreateLevel = createContext<React.MutableRefObject<number> | null>(null)
const useLevel = () => useContext(CreateLevel)

export { CreateLevel , useLevel }