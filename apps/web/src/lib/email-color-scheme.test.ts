import { describe, expect, it } from "vitest";
import { pinEmailColorScheme } from "./email-color-scheme";

const html = "<style>@media (prefers-color-scheme: dark) { .a { color: #fff } }</style>";

describe("pinEmailColorScheme", () => {
  it("makes dark queries always match when pinned to dark", () => {
    expect(pinEmailColorScheme(html, "dark")).toContain("@media (min-width: 0px)");
  });

  it("makes dark queries never match when pinned to light", () => {
    expect(pinEmailColorScheme(html, "light")).toContain("@media (min-width: 100000px)");
  });

  it("inverts light queries and tolerates spacing and case", () => {
    const light = "@media ( PREFERS-COLOR-SCHEME :light ) and (max-width: 600px) {}";
    expect(pinEmailColorScheme(light, "dark")).toBe(
      "@media (min-width: 100000px) and (max-width: 600px) {}",
    );
  });

  it("leaves html without scheme queries unchanged", () => {
    expect(pinEmailColorScheme("<p>hi</p>", "dark")).toBe("<p>hi</p>");
  });
});
