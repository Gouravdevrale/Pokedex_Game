import { useContext } from "react"
import PokeBall from "../assets/pokeball.png"
import PokeContext from "../context/PokeContext"

const ScoreCard = () => {

    const { score, life } = useContext(PokeContext)

    // Don't render if game is lost (life === 0)
    if (life === 0) {
        return null;
    }

    return (
        <div className='w-full my-6 flex items-center justify-between'>
            <h2 className='text-lg font-bold'>Score : {score}</h2>
            <ul className='flex space-x-2'>
                {
                    life === 3 ? (<>
                        <li>
                            <img src={PokeBall} className="h-8" alt="" />
                        </li>
                        <li>
                            <img src={PokeBall} className="h-8" alt="" />
                        </li>
                        <li>
                            <img src={PokeBall} className="h-8" alt="" />
                        </li>
                    </>) : life === 2 ? (<>
                        <li>
                            <img src={PokeBall} className="h-8" alt="" />
                        </li>
                        <li>
                            <img src={PokeBall} className="h-8" alt="" />
                        </li>
                    </>) : (<>
                        <li>
                            <img src={PokeBall} className="h-8" alt="" />
                        </li>
                    </>)
                }
            </ul>
        </div>
    )
}

export default ScoreCard
