// @ts-check
import nextjs from "@prisma/composer/nextjs";
import { compute } from "@prisma/composer-prisma-cloud";

export default compute({
  name: "builds-12",
  deps: {},
  build: nextjs({ module: import.meta.url, appDir: "." }),
});
