// Get HTML elements
const countryInput = document.getElementById("countryCode");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

// Listen for button clicks
searchBtn.addEventListener("click", getCountry);
countryInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getCountry();
    }
});

// Function to fetch country information
async function getCountry() {

    // Get country code from input
    const countryCode = countryInput.value.trim().toUpperCase();

    // Check empty input
    if (countryCode === "") {
        result.innerHTML = "<p>Please enter a country code.</p>";
        return;
    }

    // Show loading message
    result.innerHTML = `
    <div class="loader"></div>
    <p class="loading-text">Searching for country...</p>
`;

    try {
        // Send GET request
        let url;

if (countryCode.length === 2 || countryCode.length === 3) {
    url = `https://countries.dev/alpha/${encodeURIComponent(countryCode)}`;
} else {
    url = `https://countries.dev/name/${encodeURIComponent(countryCode)}`;
}

const response = await fetch(url);
      console.log("API URL:", url);
console.log("Status:", response.status);

        // Check response
        if (!response.ok) {
            throw new Error("Country not found!");
        }

        // Convert response to JSON
        const data = await response.json();

let country;

if (Array.isArray(data)) {

    // Find the exact country name
    country = data.find(
        item => item.name.toLowerCase() === countryCode.toLowerCase()
    );

    // If there is only one result, use it
    if (!country && data.length === 1) {
        country = data[0];
    }

    // Handle multiple matches
    if (!country) {
        throw new Error("Multiple countries found. Please enter a more specific name.");
    }

} else {
    country = data;
}

        // Display country information
        result.innerHTML = `
            <h2>${country.name}</h2>

            <h1 style="text-align:center; font-size:60px;">
    ${country.flag}
</h1>

            <p><strong>Capital:</strong> ${country.capital || "N/A"}</p>
            <p><strong>Region:</strong> ${country.region || "N/A"}</p>
            <p><strong>Population:</strong>
                ${country.population.toLocaleString()}
            </p>
            <p><strong>Area:</strong>
                ${country.area.toLocaleString()} km²
            </p>
            <p><strong>Calling Code:</strong>
                ${country.callingCodes?.join(", ") || "N/A"}
            </p>
            <p><strong>Languages:</strong>
                ${country.languages?.map(lang => lang.name).join(", ") || "N/A"}

            </p>
            <p><strong>Currency:</strong>
${country.currencies?.map(currency =>
    `${currency.name} (${currency.code})`
).join(", ") || "N/A"}
</p>
        `;

    }  catch (error) {

    if (error instanceof TypeError) {
        result.innerHTML = `
            <p class="error-message">
                No internet connection. Please try again.
            </p>
        `;
    } else {
        result.innerHTML = `
            <p class="error-message">
                Country not found. Please check your country name or code.
            </p>
        `;
    }
}
}