// @ts-check
import { module } from "@prisma/composer";
import builds12Service from "./service.mjs";

export default module("build-12", ({ provision }) => {
  provision(builds12Service, { id: "builds12" });
});
