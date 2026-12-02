import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("exports a component function", () => {
    expect(typeof App).toBe("function");
    expect(createElement(App)).toBeTruthy();
  });
});
