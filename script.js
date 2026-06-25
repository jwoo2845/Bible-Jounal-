let VERSION = "en-kjv"; 
const verses = [ 
    { book:"john", chapter:3, verse:16 }, 
    { book:"romans", chapter:8, verse:28 }, 
    { book:"philippians", chapter:4, verse:13 }, 
    { book:"psalms", chapter:119, verse:105 }, 
    { book:"proverbs", chapter:3, verse:5 }, 
    { book:"isaiah", chapter:41, verse:10 } ]; 
    
document.getElementById("currentDate").textContent = 
new Date().toLocaleDateString( 
    "en-US", 
        { 
            year:"numeric",
            month:"long", 
            day:"numeric"
         } 
        );
       document 
       .getElementById("versionSelect") 
       .addEventListener("change", e => { 
            VERSION = e.target.value; 
            loadCards(); 
        }); 
        async function getVerse(
             book, 
             chapter, 
             verse ){
                
                const url = `https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/${VERSION}/books/${book}/chapters/${chapter}/verses/${verse}.json`; 
                const response = await fetch(url); 
                return await response.json();
             } 
             async function loadCards(){ 
                const container = 
                document.getElementById( 
                    "cardsContainer" ); 
                container.innerHTML = ""; 
                const day = Math.floor( Date.now() / 86400000 );
                const todayCards = [ 
                    verses[ day % verses.length ], 
                    verses[ (day + 1) % verses.length ], 
                    verses[ (day + 2) % verses.length ] ]; 
                    const labels = [ "Today's Scripture", "Reflection", "Encouragement" ]; 
                    for( let i = 0; i < 3; i++ ){
                         const item = todayCards[i]; 
                         const data = await getVerse( item.book, item.chapter, item.verse ); 
                         const card = document.createElement( "div" ); 
                         card.className = "card-container"; 
                         card.innerHTML = `
                          <div class="card">
                           <div class="card-front"> 
                            <div class="card-label"> ${labels[i]} </div> 
                            <div class="reference"> ${item.book} ${item.chapter}:${item.verse} </div>
                             <div class="tap"> Click to Read > </div> 
                             </div> 
                             <div class="card-back"> 
                                <div class="verse-text"> ${data.text} </div> 
                            </div> 
                        </div> `;
                         
                        card .querySelector(".card") .addEventListener( 
                            "click", function(){ this.classList.toggle( "flipped" ); } ); 
                            container.appendChild( card ); } } 
                        loadCards();



const reflectionBtn =
document.getElementById(
    "saveReflection"
);

reflectionBtn.addEventListener(
    "click",
    saveReflection
);

function saveReflection(){

    const input =
    document.getElementById(
        "reflectionInput"
    );

    const text =
    input.value.trim();

    if(!text) return;

    const reflections =
    JSON.parse(
        localStorage.getItem(
            "reflections"
        )
    ) || [];

    const title =
document.getElementById(
    "reflectionTitle"
).value.trim();

reflections.unshift({

    title,

    text,

    date:
    new Date()
    .toLocaleDateString(),

    createdAt:
    Date.now()

});

    localStorage.setItem(

        "reflections",

        JSON.stringify(
            reflections
        )

    );

    input.value = "";

    alert(
        "Reflection Saved"
    );

}

