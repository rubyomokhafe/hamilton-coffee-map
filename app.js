// StAuth10244: I Ruby Omokhafe, 000954254 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

let map;
let markers = [];
let userMarker = null;
let infoWindow;
let directionsService;
let directionsRenderer;

// Initialize map when Google Maps loads
function initMap() {
  // Create map centered on Hamilton
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 43.2557, lng: -79.8711 },
    zoom: 13,
    mapId: "DEMO_MAP_ID"
  });
  
  // Create  single reusable infowindow
  infoWindow = new google.maps.InfoWindow();
  
  // Set up directions
  directionsService = new google.maps.DirectionsService();
  directionsRenderer = new google.maps.DirectionsRenderer();
  directionsRenderer.setMap(map);
  
  // Add all café markers
  addAllMarkers();
  
  // Set up event listeners
  setupFilters();
  setupGeolocation();
  setupAddCafeForm();
}
// Add all markers to the map
function addAllMarkers() {
  cafes.forEach((cafe, index) => {
    createMarker(cafe, index);
  });
}

// Create a single marker
function createMarker(cafe, index) {
  // Choose icon color based on category
  let iconUrl;
  switch(cafe.CATEGORY) {
    case "Coffee Shop":
      iconUrl = "http://maps.google.com/mapfiles/kml/paddle/grn-blank.png";
      break;
    case "Specialty Coffee":
      iconUrl = "http://maps.google.com/mapfiles/kml/paddle/ylw-blank.png";
      break;
    case "Chain Café":
      iconUrl = "http://maps.google.com/mapfiles/kml/paddle/blu-blank.png";
      break;
    case "Café & Eatery":
      iconUrl = "http://maps.google.com/mapfiles/kml/paddle/pink-blank.png";
      break;
    default:
      iconUrl = "http://maps.google.com/mapfiles/kml/paddle/wht-blank.png";
  }
  
  // Create icon element
  const icon = document.createElement("img");
  icon.src = iconUrl;
  
  // Create the marker
  const marker = new google.maps.marker.AdvancedMarkerElement({
    map: map,
    position: { lat: cafe.LATITUDE, lng: cafe.LONGITUDE },
    title: cafe.NAME,
    content: icon
  });
  
  // Store café info in the marker
  marker.cafeInfo = cafe;
  
  // Click to show info
  marker.addListener('click', function() {
    showCafeInfo(this);
  });
  
  // Add to markers array
  markers.push(marker);
}