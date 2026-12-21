# GeoCompass

An independently written, dependency-free browser utility for GIS practitioners who need an approximate distance and direction between two geographic coordinates.

## Use

Open `index.html` in a browser. Enter decimal latitude and longitude for the origin and destination (WGS84), click Calculate, and optionally export CSV. The preset coordinates are illustrative city locations, not client sites.

## Methods and limitations

- Great-circle distance using Haversine and mean Earth radius 6,371,008.8 m.
- Initial great-circle bearing from true north (clockwise), not magnetic or grid north; eight compass sectors.
- DMS conversion includes hemisphere and rounding carry.
- Bearing is undefined for coincident points, near-antipodal points, and polar origin.
- Approximate spherical results only. Use an ellipsoidal geodesic library and suitable projected CRS for engineering, surveying or regulated work.

No coordinates are transmitted to a server.

## Tests

With Node.js installed, run `node test.js`. Checks cover cardinal direction, equatorial distance, antimeridian, undefined bearings, limits and DMS rounding.

Source code is MIT licensed under the repository license. Contributions via GitHub issues and pull requests are welcome.
