import Card from "./Card"

function Board({deck,flippedIds,locked,onCardClick}){
    const columns=Math.ceil(Math.sqrt(deck.length))

    return(
        <div className="board" style={{gridTemplateColumns:`repeat(${columns},1fr)`}}>
            {deck.map(card=>{
                const isFlipped=flippedIds.includes(card.id)||card.matched
                return(
                    <Card
                        key={card.id}
                        card={card}
                        isFlipped={isFlipped}
                        onClick={onCardClick}
                        isLocked={locked}
                    />
                )
            })}
        </div>
    )
}
export default Board