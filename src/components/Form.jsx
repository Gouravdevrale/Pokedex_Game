import React, { useContext, useEffect, useState } from 'react'
import PokeContext from '../context/PokeContext'
import { fetchPokemon } from '../context/PokeService'

const Form = () => {

    const { pokeData, dispatch, score, life } = useContext(PokeContext)

    const [answer, setAnswer] = useState("")
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [wrongAnswer, setWrongAnswer] = useState(null)

    const restartGame = () => {
        window.location.href = "/"
    }

    const getPokemon = async () => {
        const data = await fetchPokemon()
        dispatch({
            type: "FETCH_POKEMON",
            payload: data
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsSubmitted(true)

        if ((answer).trim() === pokeData.pokemonName) {
            // Increase Score
            dispatch({
                type: "INCREASE_SCORE",
            })
            setWrongAnswer(null)
        } else {
            dispatch({
                type: "DECREASE_LIFE"
            })
            setWrongAnswer(pokeData.pokemonName)
        }

        setTimeout(() => {
            getPokemon()
            setIsSubmitted(false)
            setWrongAnswer(null)
        }, 4000)

        setAnswer("")
    }

    if (score === 100) {
        return (
            <>
                <h1 className='text-2xl font-bold  text-center  text-yellow-500'>Congratulation You Won The Game</h1>
                <button onClick={restartGame} className='bg-blue-500 hover:bg-blue-800 cursor-pointer p-2 my-4 text-lg font-bold w-full rounded-md text-white'>Play Again</button>
            </>
        )
    }
    if (life === 0) {
        return (
            <>
 {wrongAnswer && (
                <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded-md text-red-600">
                    <p>Wrong! The correct answer was: <span className="font-bold">{wrongAnswer}</span></p>
                </div>
            )}

                <h1 className='text-2xl font-bold text-center text-red-500'>You Lose The Game</h1>
                <button onClick={restartGame} className='bg-blue-500 hover:bg-blue-600 cursor-pointer p-2 my-4 text-lg font-bold w-full rounded-md text-white'>Play Again</button>
            </>
        )
    }


    return (
        <form className='w-full mt-6' onSubmit={handleSubmit}>
            {wrongAnswer && (
                <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded-md text-red-600">
                    <p>Wrong! The correct answer was: <span className="font-bold">{wrongAnswer}</span></p>
                </div>
            )}
            <input 
                value={answer} 
                onChange={e => setAnswer(e.target.value)} 
                type="text" 
                placeholder='Enter Pokemon Name' 
                className='border border-gray-400 w-full p-2 rounded-md disabled:bg-gray-100 disabled:cursor-not-allowed' 
                required 
                disabled={isSubmitted}
            />
            <button 
                className='my-2 bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full rounded-md p-2 font-bold text-white disabled:bg-emerald-300 disabled:cursor-not-allowed' 
                disabled={isSubmitted}
            >
                Submit Answer
            </button>
        </form>
    )
}

export default Form
