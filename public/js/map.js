mapboxgl.accessToken = mapToken;


const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/dark-v11",
  center: listing.geometry.coordinates,
  zoom: 9
});

// Create marker element
const markerEl = document.createElement("div");
markerEl.className = "house-marker";
markerEl.innerHTML = '<i class="fa-solid fa-house"></i>';
// Add marker
const Marker= new mapboxgl.Marker(markerEl)
  .setLngLat(listing.geometry.coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset: 25 })
      .setHTML(`<h4>${listing.location}</h4><p>Exact location provided after booking</p> `)
  )
  .addTo(map);
