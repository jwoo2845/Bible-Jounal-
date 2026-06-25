
loadReflections();

function loadReflections(){

    const reflections =
    JSON.parse(
        localStorage.getItem(
            "reflections"
        )
    ) || [];

    const list =
    document.getElementById(
        "reflectionList"
    );

    if(reflections.length === 0){

        list.innerHTML = `
            <div class="empty-state">
                No reflections saved yet.
            </div>
        `;

        return;
    }

    list.innerHTML = "";

    reflections.forEach(item => {

        list.innerHTML += `

        <article class="journal-entry">

            <div class="entry-date">
                ${item.date}
            </div>

            <h3 class="entry-title">
            ${item.title || "Reflection"}
            </h3>

            <p class="entry-text">
                ${item.text}
            </p>

        </article>

        `;

    });

}

