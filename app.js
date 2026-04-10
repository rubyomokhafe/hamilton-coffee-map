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