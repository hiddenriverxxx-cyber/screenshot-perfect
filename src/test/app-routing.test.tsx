import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

const makeRouter = (basepath = "/") =>
  createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    basepath,
    trailingSlash: "always",
  });

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const matches = makeRouter().matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.routeId).toBe("/");
  });

  it("matches the about and posts pages", () => {
    expect(makeRouter().matchRoutes("/about/").at(-1)?.routeId).toBe("/about");
    expect(makeRouter().matchRoutes("/posts/").at(-1)?.routeId).toBe("/posts/");
  });

  it("matches an article page through the dynamic slug route", () => {
    expect(makeRouter().matchRoutes("/posts/static-test/").at(-1)?.routeId).toBe("/posts/$slug");
  });
});

describe("Static GitHub Pages routing", () => {
  it("matches the article page after the repository prefix is stripped", () => {
    expect(makeRouter("/example-repo/").matchRoutes("/posts/static-test/").at(-1)?.routeId).toBe(
      "/posts/$slug",
    );
  });

  it("keeps the repository prefix in generated page links", () => {
    const router = makeRouter("/example-repo/");
    expect(router.buildLocation({ to: "/" }).href).toBe("/example-repo/");
    expect(router.buildLocation({ to: "/about/" }).href).toBe("/example-repo/about/");
    expect(router.buildLocation({ to: "/posts/" }).href).toBe("/example-repo/posts/");
    expect(
      router.buildLocation({ to: "/posts/$slug/", params: { slug: "static-test" } }).href,
    ).toBe("/example-repo/posts/static-test/");
  });
});
