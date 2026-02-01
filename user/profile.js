document.getElementById("weatherForm").addEventListener("submit", async function (event) {
    event.preventDefault(); // Prevent form submission

    const apiKey = "ba07eb5752bf44b691355453252102"; // Your API Key
    const city = document.getElementById("location").value;
    const date = document.getElementById("date").value;

    if (!city || !date) {
        console.error("Please enter both location and date.");
        return;
    }

    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&dt=${date}`;

    try {
        const response = await fetch(url);
        console.log(response);
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }
        if (response.status === 400) {
            document.getElementById("errorResult").style.display = "block";
            document.getElementById("weatherResult").style.display = "none";
        }
        
        const data = await response.json();
        const forecast = data.forecast.forecastday[0].day;

        // Update the weather result section
        document.getElementById("weatherCity").textContent = city;
        document.getElementById("weatherDate").textContent = date;
        document.getElementById("weatherCondition").textContent = forecast.condition.text;
        document.getElementById("weatherTemperature").textContent = forecast.avgtemp_c;
        document.getElementById("weatherHumidity").textContent = forecast.avghumidity;
        document.getElementById("weatherIcon").src = `https:${forecast.condition.icon}`;

        // Show the weather result section
        document.getElementById("weatherResult").style.display = "block";

    } catch (error) {
        //  console.error("Error fetching weather data:", error.message);
        document.getElementById("errorResult").style.display = "none";
    }
});