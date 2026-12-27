import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});


describe("Static GitHub Pages routing", () => {
  it("matches the test article after the repository prefix is stripped", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() }, basepath: "/example-repo/", trailingSlash: "always" });
    expect(router.matchRoutes("/posts/static-test/").at(-1)?.routeId).toBe("/posts/static-test");
  });
  it("keeps the repository prefix in generated article links", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() }, basepath: "/example-repo/", trailingSlash: "always" });
    expect(router.buildLocation({ to: "/posts/static-test/" }).href).toBe("/example-repo/posts/static-test/");
  });
});
