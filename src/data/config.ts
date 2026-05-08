export const SITE_CONFIG = {
  // Paste your Google My Maps share link here (mymaps.google.com → Share → "Anyone with the link").
  // Leave empty string to hide the "View on Google Maps" button.
  googleMapsUrl: 'https://maps.app.goo.gl/8bE1EuBvCshSBVts6',
}

// Geographic bounding box of the map image (south_bay_map_stylized.png).
// x = (lng - lonWest) / (lonEast - lonWest)   → 0 = left edge, 1 = right edge
// y = (latNorth - lat) / (latNorth - latSouth) → 0 = top edge,  1 = bottom edge
// Adjust these if you swap the map image for one with different coverage.
export const MAP_BOUNDS = {
  latNorth: 37.51,
  latSouth: 37.22,
  lonWest:  -122.29,
  lonEast:  -121.75,
}
