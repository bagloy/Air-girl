import { useLoading } from "../../globalContext/loading"
import { useState, useEffect } from "react"
import "../../css/load.css"

const Load = () => {
    const [message, setMeassage] = useState<string>("...")
    const loading = useLoading()

    useEffect(() => {
        if (loading.player) return setMeassage(" imagens do jogador");
        if (loading.wallpaper) return setMeassage(" imagem do plano de fundo")
        if (loading.obstacles) return setMeassage(" imagens dos obstáculos");
    }, [loading])
    
    return (
        <div className="load" >
            <h1 className="message" lang="pt-BR">Carregando{message}</h1>
        </div>
    )
}

export default Load