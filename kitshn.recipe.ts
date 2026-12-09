import { defineApp, site } from "kitshn";

// A static site from `site`, open to everyone through its Room on the map. The build adds the frozen trip-log
// photos (tools/kitshn-build.sh); the uploader and its sign-in of KitSHn 1 are not part of it.
export default defineApp(
  site({
    build: "sh tools/kitshn-build.sh",
    output: "site",
    hostname: true,
    previews: true,
  }),
);
