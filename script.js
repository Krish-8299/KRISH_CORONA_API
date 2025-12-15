document.getElementById("btn").addEventListener("click", async () => {
    const stateInput = document.getElementById("stateInput");
    const err = document.getElementById("err");
    const resultCard = document.getElementById("resultCard");

    const userInput = stateInput.value.trim().toLowerCase().replaceAll(" ", "");

    if (!userInput) {
        err.innerHTML = "Please enter a state name";
        resultCard.style.display = "none";
        return;
    }

    try {
        const res = await fetch("https://disease.sh/v3/covid-19/gov/India");
        if (!res.ok) throw new Error("Network error");
        const data = await res.json();

        const states = data.states;

        const stateData = states.find(s => 
            s.state.toLowerCase().replaceAll(" ", "").includes(userInput)
        );

        if (!stateData) {
            err.innerHTML = "State not found";
            resultCard.style.display = "none";
            return;
        }

        err.innerHTML = "";
        resultCard.style.display = "block";

        document.getElementById("stateName").innerHTML = stateData.state;
        document.getElementById("cases").innerHTML = stateData.cases;
        document.getElementById("deaths").innerHTML = stateData.deaths;
        document.getElementById("recovered").innerHTML = stateData.recovered;

    } catch (error) {
        err.innerHTML = "Error fetching data";
        resultCard.style.display = "none";
        console.error(error);
    }
});
