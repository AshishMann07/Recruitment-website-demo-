document.getElementById("useLocation").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      // Reverse geocode using OpenStreetMap Nominatim API
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`;
      try {
        const response = await fetch(url);
        const data = await response.json();
        const city =
          data.address.city ||
          data.address.town ||
          data.address.village ||
          "Unknown location";
        const country = data.address.country || "";
        document.getElementById("location").value = `${city}, ${country}`;
      } catch (error) {
        document.getElementById("location").value =
          `Lat: ${latitude}, Lon: ${longitude}`;
        console.error("Location fetch error:", error);
      }
    });
  } else {
    alert("Geolocation is not supported by your browser.");
  }
});

document.getElementById("searchButton").addEventListener("click", () => {
  const jobTitle = document.getElementById("jobTitle").value;
  const location = document.getElementById("location").value;
  const filter = document.getElementById("filters").value;
  const search = document.getElementById("searchAnything").value;

  alert(`Searching for:
- Job Title: ${jobTitle}
- Location: ${location}
- Filter: ${filter}
- Search Keyword: ${search}`);
});
