import { cfApp, defineApp } from "kitshn";

// A static site from `site`, open to everyone through its Room on the map. The build adds the frozen trip-log
// photos (tools/kitshn-build.sh); the uploader and its sign-in of KitSHn 1 are not part of it.
export default defineApp(
  cfApp({
    build: "sh tools/kitshn-build.sh",
    assets: "site",
    hostname: true,
    previews: true,
  }),
);
