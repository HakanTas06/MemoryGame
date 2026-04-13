export const ALL_ICONS=[
    '🌀','🌈','☂️','⛱️','❄️','☃️','🐦','🐱','🐶','🦊','🐸','🐢','🦉','🐼','🐨','🦁','🐵','🦢','🐠'
]
//Diziyi yerinde değiştirmeden karıştır.
export function shuffle(array){
    //Orjinal diziyi bozmamak için bir kopyasını oluştur.
    const arr=array.slice()
    //Dizinin son elemanından başayarak başa doğru ilerle
    for(let i =arr.length-1;i>0;i--)
    {
        //0 ile i arasında rastgele bir indeks seç
        const j =Math.floor(Math.random()*(i+1))
        //Seçilen iki elemanın yerini değiştir 
        ;[arr[i],arr[j]]=[arr[j],arr[i]]
    }
    return arr //Karıştırılmış yeni düzüyi döndür
}

export function buildDeck(pairsCount){
    //Tğm ikonları karıştır ve istenen çift sayısı kadarını al
    const icons=shuffle(ALL_ICONS).slice(0,pairsCount)
    //Her ikon için iki adet kart oluştur
    const deck=shuffle(
        icons.flatMap((icon,idx)=>[
            {
                id:`${idx}-a`,//kart için benzersiz id(biinci kopya)
                icon,//kartın üzerinde gösterilecek icon
                matched:false//başlanğıçta eşleşmemiş durumda
            },
            {
                id:`${idx}-b`,//ikinci kopya
                icon,//aynı icon
                matched:false//başta eşleşme durumnu
            },
        ])
    )
    return deck
}