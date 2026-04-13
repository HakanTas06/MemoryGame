function Card({ card, isFlipped, onClick, isLocked }) {
  return (
    <button
      className={`card ${isFlipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`}
      onClick={() => !isLocked && onClick(card)}
      disabled={card.matched}
      aria-label={isFlipped ? card.icon : 'Kapalı kart'}
    >
      <span className="card-face card-front">?</span>
      <span className="card-face card-back">{card.icon}</span>
    </button>
  )
}
export default Card