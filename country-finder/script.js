
const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const countryResult = document.getElementById("countryResult");
const message = document.getElementById("message");


async function searchCountry() {
    const countryCode = countryInput.value.trim().toUpperCase();

    if (!countryCode) {
        message.textContent = "Please enter a country code!";
        countryResult.innerHTML = "";
        return;
    }

    message.textContent = "Loading...";
    countryResult.innerHTML = "";

    try {
        const response = await fetch(
            `https://countries.dev/alpha/${encodeURIComponent(countryCode)}`
        );

        if (!response.ok) {
            throw new Error("Country not found!");
        }

        const data = await response.json();

        message.textContent = "";

        countryResult.innerHTML = `
            <h2>${data.name || "Unknown Country"}</h2>
            ${data.flag ? `<img src="${data.flag}" alt="Country flag">` : ""}
            <p><strong>Capital:</strong> ${data.capital || "N/A"}</p>
            <p><strong>Region:</strong> ${data.region || "N/A"}</p>
            <p><strong>Population:</strong> ${data.population?.toLocaleString() || "N/A"}</p>
        `;

    } catch (error) {
        message.textContent = error.message;
        countryResult.innerHTML = "";
    }
}


searchBtn.addEventListener("click", searchCountry);


countryInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchCountry();
    }
});
