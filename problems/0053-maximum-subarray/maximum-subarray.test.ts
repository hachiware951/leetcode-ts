import { describe, expect, it } from "vitest";

import { cases } from "./cases";
import { maxSubArray as bruteForceRecomputeSum } from "./solutions/brute-force-recompute-sum";
import { maxSubArray as bruteForceRunningSum } from "./solutions/brute-force-running-sum";
import { maxSubArray as kadane } from "./solutions/kadane";

type MaxSubArraySolution = (nums: number[]) => number;

const solutions = [
  ["brute-force-recompute-sum.ts", bruteForceRecomputeSum],
  ["brute-force-running-sum.ts", bruteForceRunningSum],
  ["kadane.ts", kadane],
] as const satisfies ReadonlyArray<readonly [string, MaxSubArraySolution]>;

describe("0053. Maximum Subarray", () => {
  for (const [name, solve] of solutions) {
    it(`validates ${name}`, () => {
      for (const testCase of cases) {
        expect(solve(testCase.input.nums)).toBe(testCase.expected);
      }
    });
  }
});
