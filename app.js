// ==========================================================================
// 1. DATA STRUCTURES (Ported from your Ruby Hash models)
// ==========================================================================
const PLANETS = {
  Mercury: 0.39, Venus: 0.72, Earth: 1.00, Mars: 1.52,
  Jupiter: 5.20, Saturn: 9.58, Uranus: 19.22, Neptune: 30.05, Pluto: 39.48
};

const GROUPINGS = {
  terrestrial_trio: ["Mercury", "Venus", "Earth"],
  asteroid_border: ["Mars", "Jupiter"],
  deep_space_duo: ["Uranus", "Neptune"],
  the_outer_limits: ["Saturn", "Pluto"]
};

// ==========================================================================
// 2. DOM ELEMENT TARGETS
// ==========================================================================
const choice1Select = document.getElementById("choice1");
const choice2Select = document.getElementById("choice2");
const calculateBtn  = document.getElementById("calculate-btn");
const resultBox     = document.getElementById("result-box");
const resultTitle   = document.getElementById("result-title");
const resultValue   = document.getElementById("result-value");
const resultLightTime = document.getElementById("result-light-time");
const distanceBarFill  = document.getElementById("distance-bar-fill");
const distanceBarLabel = document.getElementById("distance-bar-label");
const funTravelFact = document.getElementById("fun-travel-fact");

// Helper function to turn "terrestrial_trio" into "Terrestrial Trio"
function formatLabel(key) {
  return key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// Helper function to turn AU into a crisp "Xm Ys" light-time string
function formatLightTime(au) {
  const LIGHT_MINUTES_PER_AU = 8.3167;
  const totalSeconds = Math.round(au * LIGHT_MINUTES_PER_AU * 60);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `≈ ${minutes}m ${seconds}s light-time`;
}

// Helper function to update the visual distance bar compared to Pluto
function updateDistanceBar(au) {
  const PLUTO_AU = PLANETS.Pluto; // 39.48 AU
  const rawPercent = (au / PLUTO_AU) * 100;
  // Cap the visual bar width at 100% so big group sums don't spill out!
  const cappedWidth = Math.min(rawPercent, 100);

  distanceBarFill.style.width = `${cappedWidth}%`;

  if (rawPercent > 100) {
    distanceBarLabel.innerText = `${rawPercent.toFixed(0)}% of Pluto's orbit (beyond Pluto! 🌌)`;
  } else {
    distanceBarLabel.innerText = `${rawPercent.toFixed(1)}% of Pluto's orbit (${PLUTO_AU} AU)`;
  }
}

// Helper function to estimate road-trip time at 100 km/h (roughly 149.6M km per AU)
function formatRoadTripTime(au) {
  const KM_PER_AU = 149597870.7;
  const totalKm = au * KM_PER_AU;
  const hours = totalKm / 100; // 100 km/h highway cruise
  const years = hours / (24 * 365.25);

  if (years < 1) {
    return `🚗 Road trip at 100 km/h: ~${Math.round(years * 12)} months`;
  }
  return `🚗 Road trip at 100 km/h: ~${Math.round(years).toLocaleString()} years`;
}

// ==========================================================================
// 3. INITIALIZATION: Populate Dropdowns Automatically on Page Load
// ==========================================================================
function populateMenus() {
  // Combine all choices into a single layout list for the selectors
  const groupKeys = Object.keys(GROUPINGS);
  const planetKeys = Object.keys(PLANETS);

  // Add the astronomical combination groups first
  groupKeys.forEach(group => {
    const formattedName = formatLabel(group);

    const option1 = new Option(`🌌 Group: ${formattedName}`, group);
    const option2 = new Option(`🌌 Group: ${formattedName}`, group);
    choice1Select.add(option1);
    choice2Select.add(option2);
  });

  // Add individual standalone planets
  planetKeys.forEach(planet => {
    const option1 = new Option(`🪐 Planet: ${planet}`, planet);
    const option2 = new Option(`🪐 Planet: ${planet}`, planet);
    choice1Select.add(option1);
    choice2Select.add(option2);
  });
}

// ==========================================================================
// 4. MATHEMATICAL CALCULATION LOGIC
// ==========================================================================

// Helper function to resolve the value of an input (sums up groups, returns planet floats)
function getDistanceValue(selection) {
  if (GROUPINGS[selection]) {
    // JavaScript alternative to Ruby's .sum array loop method
    return GROUPINGS[selection].reduce((total, planet) => total + PLANETS[planet], 0);
  } else if (PLANETS[selection]) {
    return PLANETS[selection];
  }
  return null;
}

// Main execution process triggered by the UI button click
function launchCalculation() {
  const val1 = choice1Select.value;
  const val2 = choice2Select.value;

  // Guard clause: Ensure at least an origin option is picked
  if (!val1) {
    alert("Please select at least an Origin configuration first!");
    return;
  }

  const dist1 = getDistanceValue(val1);
  const label1 = formatLabel(val1);

  if (!val2) {
    // Mode 1: Single item query mode
    resultTitle.innerText = `Distance for ${label1}`;
    resultValue.innerText = `${dist1.toFixed(2)} AU`;
    resultLightTime.innerText = formatLightTime(dist1);
    updateDistanceBar(dist1);
  } else {
    // Mode 2: Absolute distance BETWEEN two selections
    const dist2 = getDistanceValue(val2);
    const label2 = formatLabel(val2);
    const absoluteDifference = Math.abs(dist1 - dist2);

    resultTitle.innerText = `Distance from ${label1} to ${label2}`;
    // .toFixed(2) solves that weird floating point precision bug automatically
    resultValue.innerText = `${absoluteDifference.toFixed(2)} AU`;
    resultLightTime.innerText = formatLightTime(absoluteDifference);
    updateDistanceBar(absoluteDifference);
  }

  // Make the hidden result window visible smoothly on the layout grid
  resultBox.classList.remove("hidden");
}

// ==========================================================================
// 5. EVENT LISTENERS
// ==========================================================================
document.addEventListener("DOMContentLoaded", populateMenus);
calculateBtn.addEventListener("click", launchCalculation);
