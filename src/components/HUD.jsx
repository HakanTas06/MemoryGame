
export default function HUD({level,moves,score,onRestart}){
    return(
        <div className="hud">
            <div>Seviye: {level}</div>
            <div>Hamle: {moves}</div>
            <div>Puan: {score}</div>
            <button className="restart" onClick={onRestart}>Yeniden Başlat</button>
        </div>
    )
}