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
    mapId: "8c7a3d2b22a58df06db5c880"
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
// Show infowindow with café details and directions button
function showCafeInfo(marker) {
  const cafe = marker.cafeInfo;
  
  const content = `
    <div style="padding: 10px; max-width: 250px;">
      <h5 style="margin-bottom: 10px;">${cafe.NAME}</h5>
      <p style="margin: 5px 0;"><strong>Address:</strong><br>${cafe.ADDRESS}</p>
      <p style="margin: 5px 0;"><strong>Category:</strong> ${cafe.CATEGORY}</p>
      <p style="margin: 5px 0;"><strong>Hours:</strong> ${cafe.HOURS || 'N/A'}</p>
      <button onclick="getDirectionsTo(${cafe.LATITUDE}, ${cafe.LONGITUDE})" 
              style="margin-top: 10px; padding: 8px 15px; background: #0d6efd; color: white; border: none; border-radius: 4px; cursor: pointer;">
        Get Directions
      </button>
    </div>
  `;
  
  infoWindow.setContent(content);
  infoWindow.open(map, marker);
}

// Get directions from user location to café
function getDirectionsTo(lat, lng) {

  // BUG: Should clear previous directions first
  // directionsRenderer.setDirections({routes: []});
  
  if (!userMarker) {
    alert("Please enable your location first!\n\nClick the 'Show My Location' button.");
    return;
  }
  
  const request = {
    origin: userMarker.position,
    destination: { lat: lat, lng: lng },
    travelMode: google.maps.TravelMode.DRIVING
  };
  
  directionsService.route(request, function(result, status) {
    if (status === 'OK') {
      directionsRenderer.setDirections(result);
    } else {
      alert('Could not get directions: ' + status);
    }
  });
}

// Set up filter button listeners
function setupFilters() {
  document.getElementById('allBtn').addEventListener('click', () => {
    filterByCategory('all');
    setActiveButton('allBtn'); // ADDED BACK
  });
  
  document.getElementById('coffeeBtn').addEventListener('click', () => {
    filterByCategory('Coffee Shop');
    setActiveButton('coffeeBtn'); // ADDED BACK
  });
  
  document.getElementById('specialtyBtn').addEventListener('click', () => {
    filterByCategory('Specialty Coffee');
    setActiveButton('specialtyBtn'); // ADDED BACK
  });
  
  document.getElementById('chainBtn').addEventListener('click', () => {
    filterByCategory('Chain Café');
    setActiveButton('chainBtn'); // ADDED BACK
  });
  
  document.getElementById('eateryBtn').addEventListener('click', () => {
    filterByCategory('Café & Eatery');
    setActiveButton('eateryBtn'); // ADDED BACK
  });
}

// Filter markers by category
function filterByCategory(category) {
  markers.forEach(marker => {
    if (category === 'all' || marker.cafeInfo.CATEGORY === category) {
      marker.map = map; // Show marker
    } else {
      marker.map = null; // Hide marker
    }
  });
}

// Update active button styling
function setActiveButton(activeId) {
  const buttons = ['allBtn', 'coffeeBtn', 'specialtyBtn', 'chainBtn', 'eateryBtn'];
  buttons.forEach(id => {
    const btn = document.getElementById(id);
    if (id === activeId) {
      btn.className = 'btn btn-primary';
    } else {
      btn.className = 'btn btn-outline-secondary';
    }
  });
}

// Set up geolocation button
function setupGeolocation() {
  document.getElementById('geolocateBtn').addEventListener('click', function() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userPos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          
          // Remove previous user marker
          if (userMarker) {
            userMarker.map = null;
          }
          
          // Create special blue marker for user
          const userIcon = document.createElement("img");
          userIcon.src = "http://maps.google.com/mapfiles/kml/paddle/blu-circle.png";
          
          userMarker = new google.maps.marker.AdvancedMarkerElement({
            map: map,
            position: userPos,
            title: "You are here",
            content: userIcon
          });
          
          // Center map on user
          map.setCenter(userPos);
          map.setZoom(14);
          
          alert("Location found!");
        },
        () => {
          alert("Geolocation failed. Please enable location services.");
        }
      );
    } else {
      alert("Your browser doesn't support geolocation.");
    }
  });
}

// Set up add café form with geocoding
function setupAddCafeForm() {
  document.getElementById('addCafeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('cafeName').value;
    const address = document.getElementById('cafeAddress').value;
    const category = document.getElementById('cafeCategory').value;
    const hours = document.getElementById('cafeHours').value;
    
    // Use Google Geocoding API
    const geocoder = new google.maps.Geocoder();
    
    geocoder.geocode({ address: address + ", Hamilton, Ontario" }, function(results, status) {
      if (status === 'OK') {
        const location = results[0].geometry.location;
        
        const newCafe = {
          NAME: name,
          ADDRESS: address,
          LATITUDE: location.lat(),
          LONGITUDE: location.lng(),
          CATEGORY: category,
          HOURS: hours || 'Hours not provided'
        };
        
        // Add to array
        cafes.push(newCafe);
        
        // Create marker
        createMarker(newCafe, cafes.length - 1);
        
        // Reset form
        document.getElementById('addCafeForm').reset();  // FIXED
        
        // Pan to new location
        map.panTo(location);  // FIXED
        map.setZoom(16);
        
        alert('Café added successfully!');
      } else {
        alert('Could not find address. Please check and try again.\n\nError: ' + status);
      }
    });
  });
}