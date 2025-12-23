import React, { useContext, useEffect } from 'react'
import PokeContext from '../context/PokeContext'
import { fetchPokemon } from '../context/PokeService'
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'

const PokemonCard = () => {

    

    const { pokeData, dispatch, visibility, score, life } = useContext(PokeContext)

    //     // Don't render if game is lost (life === 0)
    // if (life === 0) {
    //     return null;
    // }

    const { width, height } = useWindowSize()

    const getPokemon = async () => {
        const data = await fetchPokemon()
        dispatch({
            type: "FETCH_POKEMON",
            payload: data
        })
    }


    useEffect(() => {
        getPokemon()
    }, [])




    if (!pokeData) {
        return (
            <div className="w-75 h-75 bg-green-200 p-4 rounded-full flex items-center justify-center">
                <img className='h-50 rounded-full' src="https://i.pinimg.com/originals/15/3c/fb/153cfb7dcfb406a368a3dc4e35e37efb.gif" alt="" />
            </div>
        )
    }

    if (score === 100) {
        return (
            <Confetti
                width={width}
                height={height}
            />
        )
    }


    return (
        <div className={!visibility ? "w-75 h-75 bg-green-200 p-4 rounded-full flex items-center justify-center" : "w-75 h-75 bg-red-200 p-4 rounded-full flex items-center justify-center"}>
            <img className={visibility ? 'h-50 w-50 brightness-0' : 'h-50 w-50'} src={pokeData?.pokemonImage} alt="" />
        </div>
    )
}

export default PokemonCard
