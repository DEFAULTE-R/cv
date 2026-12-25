# Hari L · engineering portfolio

React and TypeScript, built with Vite. Install with `npm ci`, check with `npx tsc --noEmit` and build with `npm run build`. Host the contents of dist at any static path, including /portfolio/. Use HTTP to test so the browser can fetch the geometry.

Project summaries, slide captions, award records and credential metadata live in src/data.ts. Keep public/files and public/images in sync with those entries. The certificate links come from the QR codes on the supplied PDFs.

## CAD Lab

Viewer.tsx renders on demand. Each .bin file stores one or more display parts, little-endian. Each part header holds three uint32 values (vertex count, triangle count, RGB) and three float32 explode offsets. Each part has xyz float32 positions and uint16 triangle indices. Thermal meshes append one uint16 temperature per vertex in hundredths of a degree Celsius. Units and offsets are for viewing only.

- The arm uses component meshes extracted from the Fusion assembly, manually posed for illustration. The rover callouts use the original renders.
- The four print meshes come from the base and three jaw STL exports.
- The roll cage uses STEP centreline paths with a display tube profile. Separate text reports the later preliminary load cases.
- The laptop uses a reduced surface mesh and sampled nodal temperatures from the Discovery Explore results. Peak readings are from the original monitor. The wireframe depicts display geometry.
- SENTINEL scenarios are illustrative. No reference workshop files or proprietary solver archives are published.
