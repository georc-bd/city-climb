# City Climb

Go to the nearest bigger city, then repeat. An interactive map by GEORC.

Open `index.html`, or host this folder with GitHub Pages. There is no build step and no key.

- `data.js`: cities, links to the nearest bigger city, land outline, stitch positions
- `globe.js`: map drawing

## Method

The 100 largest cities use the UN Degree of Urbanization figures for 2025. Smaller cities use GeoNames and are capped just below the smallest of those 100. Each city links to the closest city (great-circle distance) with a larger population. 4,455 of 4,588 paths pass through Dhaka.

## Sources

- United Nations, Department of Economic and Social Affairs, Population Division (2025). World Urbanization Prospects: The 2025 Revision, Online Edition. CC BY 3.0 IGO.
- GeoNames, CC BY 4.0
- Natural Earth, public domain
- D3 and TopoJSON client, ISC licence
