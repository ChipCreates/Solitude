import { describe, expect, it } from "vitest";
import {
  getBackPatternCss,
  getBackPatternPosition,
  getBackPatternSize,
  getCompactCardMetrics,
} from "./CardWidget";

describe("card back pattern helpers", () => {
  it("resolves dragon and celestial to their purchased artwork instead of falling through to the default diamond pattern", () => {
    expect(getBackPatternCss("dragon")).toBe("url(/assets/cards/card_back_dragon_1787130558476.png)");
    expect(getBackPatternCss("celestial")).toBe("url(/assets/cards/card_back_celestial_1787130567064.png)");
    expect(getBackPatternSize("dragon")).toBe("100% 100%");
    expect(getBackPatternSize("celestial")).toBe("100% 100%");
    expect(getBackPatternPosition("dragon")).toBe("center");
    expect(getBackPatternPosition("celestial")).toBe("center");
  });

  it("still falls back to the diamond CSS pattern for an unrecognized pattern id", () => {
    expect(getBackPatternCss("not_a_real_pattern")).toContain("repeating-linear-gradient");
    expect(getBackPatternSize("not_a_real_pattern")).toBe("auto");
  });

  it("resolves bundled image patterns to their asset URLs", () => {
    expect(getBackPatternCss("bicycle")).toBe("url(/assets/cards/back_bicycle.png)");
    expect(getBackPatternCss("mystic")).toBe("url(/assets/cards/back_mystic.png)");
  });
});

describe("getCompactCardMetrics", () => {
  it("keeps mobile center pips well within card bounds on iPhone Pro Max Klondike cards (53x74)", () => {
    const numberCard = getCompactCardMetrics(53, 74, 7);
    const aceCard = getCompactCardMetrics(53, 74, 1);

    expect(numberCard.centerPipSize).toBeLessThanOrEqual(53 * 0.5);
    expect(numberCard.centerPipSize).toBeLessThanOrEqual(74 * 0.38);
    expect(aceCard.centerPipSize).toBeGreaterThan(numberCard.centerPipSize);
    expect(aceCard.centerPipSize).toBeLessThanOrEqual(53 * 0.6);
    expect(aceCard.centerPipSize).toBeLessThanOrEqual(74 * 0.45);
    expect(numberCard.rankFontSize + numberCard.cornerPipSize + numberCard.insetSide * 2).toBeLessThan(53);
  });

  it("scales cleanly down for narrow 10-column mobile Spider cards (35x49)", () => {
    const spiderCard = getCompactCardMetrics(35, 49, 10);

    expect(spiderCard.centerPipSize).toBeLessThanOrEqual(35 * 0.5);
    expect(spiderCard.rankFontSize + spiderCard.cornerPipSize + spiderCard.insetSide * 2).toBeLessThan(35);
  });
});
