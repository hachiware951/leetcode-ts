import { describe, expect, it } from "vitest";

import { cases } from "./cases";
import { maxSubArray as bruteForceRecomputeSum } from "./solutions/brute-force-recompute-sum";
import { maxSubArray as bruteForceRunningSum } from "./solutions/brute-force-running-sum";
import { maxSubArray as kadane } from "./solutions/kadane";

const solutions = [
  ["brute-force-recompute-sum.ts", bruteForceRecomputeSum],
  ["brute-force-running-sum.ts", bruteForceRunningSum],
  ["kadane.ts", kadane],
] as const;

describe("0053. Maximum Subarray", () => {
  for (const [name, solve] of solutions) {
    it(`validates ${name}`, () => {
      for (const testCase of cases) {
        expect(solve(testCase.input.nums)).toBe(testCase.expected);
      }
    });
  }
});
