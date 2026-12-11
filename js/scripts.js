const form = document.getElementById("form-recherche");
const input = document.getElementById("commune-recherche");
const title = document.getElementById("titre");
const table = document.querySelector('table');

form.addEventListener("submit", async (event) => {
    event.preventDefault(); // empêche le rechargement

    const communeRecherche = input.value.trim(); // Récupère la valeur du champ de recherche

    if (!communeRecherche) {
        resultatDiv.innerHTML = "<p>Veuillez entrer un nom de commune.</p>";
        return;
    }

    // Nettoyage affichage précédent
    title.innerHTML = "<p>Chargement...</p>";
    table.innerHTML = "";

    //https://transport.opendata.ch/v1/stationboard?station=Fribourg&limit=8
    fetch('https://transport.opendata.ch/v1/stationboard?station=' + encodeURIComponent(communeRecherche) + '&limit=8')
    .then( function(response) {
        return response.json();
    })
    .then( function(datas){

        const stationboard = datas.stationboard;

        if( stationboard.length == 0 )
        {
            title.innerHTML = "Aucun départ trouvé pour " + communeRecherche;
            return;
        }

        let row = table.insertRow();
        let cell1 = row.insertCell(0).outerHTML = "<th>Destination</th>";
        let cell2 = row.insertCell(1).outerHTML = "<th>Horaire</th>";

        stationboard.forEach(element => {
            let departureTime = new Date( element.stop.departure ).toLocaleTimeString('fr-fr', {hour:"2-digit", minute:"2-digit"});

            let row = table.insertRow();
            let cell1 = row.insertCell(0);
            let cell2 = row.insertCell(1);
            cell1.textContent = element.to; 
            cell2.textContent = departureTime;                    
        });

        title.innerHTML = "Prochains départ depuis " + communeRecherche;
    });
});