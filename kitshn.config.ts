import { defineApp } from "kitshn";

// kitshn (https://kit.yarden-zamir.com): a static site from `site`, open to everyone through its Room on the map. The
// build adds the frozen trip-log photos (tools/kitshn-build.sh); the uploader and its sign-in of KitSHn 1 are not part
// of it.
export default defineApp({
  "cf-app": {
    build: "sh tools/kitshn-build.sh",
    assets: { folder: "site" },
    hostname: "gr52.yarden-zamir.com",
  },
  previews: { hostname: "gr52-pr-{pr}.yarden-zamir.com" },
});
