import { useEffect,useMemo,useState } from "react";
import { ALL_ICONS, buildDeck } from "../utils/game";
import HUD from'../components/HUD.jsx'
import Board from'../components/Board.jsx'

export default function Game(){
const [level, setLevel] = useState(1)
  const [deck, setDeck] = useState(() => buildDeck(3))
  const [flippedIds, setFlippedIds] = useState([])
  const [locked, setLocked] = useState(false)
  const [moves, setMoves] = useState(0)
  const [score, setScore] = useState(0)
  //Açık kart objelerini huzlıca elde etmek için türetilmiş değer
  //useMemo
  //flippedIds veya deck değişmediği sürece aynı hesaplamayı tekrar yapmayalım
  //Performans ve okunabilirlik açık kartlar  kavramını tek bir yerde tanımlamamızı sağlar 
  //hafızada yer tutar ve aynı hesaplamayı tekrar tekrar yapmayı engeller.
  const flippedCards=useMemo(
    ()=>deck.filter(c=>flippedIds.includes(c.id)),
  [deck,flippedIds]
)
 useEffect(() => {
    if (flippedCards.length === 2) {
      setLocked(true)
      setMoves(m => m + 1)
      const [c1, c2] = flippedCards
      if (c1.icon === c2.icon) {
        setTimeout(() => {
          setDeck(prev => prev.map(c =>
            (c.id === c1.id || c.id === c2.id) ? { ...c, matched: true } : c
          ))
          setFlippedIds([])
          setScore(s => s + 100)
          setLocked(false)
        }, 400)
      } else {
        setTimeout(() => {
          setFlippedIds([])
          setLocked(false)
        }, 700)
      }
    }
  }, [flippedCards])

  useEffect(()=>{
    if(deck.length>0&&deck.every(c=>c.matched))
    {
      const nextLevel=level+1
      setLevel(nextLevel)
      const nextPairs=Math.min(3+nextLevel-1,ALL_ICONS.length)
      setDeck(buildDeck(nextPairs))
      setFlippedIds([])
    }
  },[deck,level])
  function handleCardClick(card){
    if(locked) return
    if(flippedIds.includes(card.id))return
    if(flippedCards.length===2)return
    setFlippedIds(prev=>[...prev,card.id])
  }
  function restart(){
    setLevel(1)
    setMoves(0)
    setScore(0)
    setFlippedIds([])
    setDeck(buildDeck(3))
    setLocked(false)
  }
  return(
    <div className="container">
      <HUD level={level} moves={moves} score={score} onRestart={restart}/>
      <Board deck={deck} flippedIds={flippedIds} locked={locked} onCardClick={handleCardClick}/>
    </div>
  )

}