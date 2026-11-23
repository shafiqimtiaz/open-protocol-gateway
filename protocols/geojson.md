---
id: "geojson"
name: "GeoJSON"
version: "RFC 7946"
domain: "data"
status: "stable"
intents:
  - "geographic-data"
  - "maps"
  - "geo-data"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc7946.html"
schema_url: "https://geojson.org/schema/GeoJSON.json"
validator_cli: ""
must_rules:
  - "MUST order every position as longitude first, then latitude."
  - "MUST use WGS 84 coordinates with decimal degrees."
  - "MUST close every LinearRing by repeating its first position as its last position."
  - "MUST follow the right-hand rule for polygon rings: exterior rings counterclockwise, holes clockwise."
must_not_rules:
  - "MUST NOT use latitude-first coordinate order."
  - "MUST NOT use a coordinate reference system other than WGS 84."
  - "MUST NOT use the pre-RFC 7946 crs member; it was removed from the format."
  - "MUST NOT put a geometry object and a properties member with a null value where a Feature is expected."
---

# GeoJSON RFC 7946

A JSON format for encoding geographic features with points, lines, and polygons. Use it for maps, location data, and spatial APIs.

```ts
// Canonical TypeScript snippet: build a valid GeoJSON FeatureCollection.
export const example = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      geometry: { type: "Point", coordinates: [-75.1652, 39.9526] },
      properties: { name: "Philadelphia" },
    },
  ],
};
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc7946.html
- Maintainer / standards body: IETF
- Version: RFC 7946
