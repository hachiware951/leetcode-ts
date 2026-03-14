import { describe, expect, it } from "vitest";

import { cases } from "./cases";
import { merge as twoPointersFromEnd } from "./solutions/two-pointers-from-end";

type MergeSolution = (
  nums1: number[],
  m: number,
  nums2: number[],
  n: number,
) => void;

const solutions = [
  ["two-pointers-from-end.ts", twoPointersFromEnd],
] as const satisfies ReadonlyArray<readonly [string, MergeSolution]>;

describe("0088. Merge Sorted Array", () => {
  for (const [name, solve] of solutions) {
    it(`validates ${name}`, () => {
      for (const testCase of cases) {
        const nums1 = [...testCase.input.nums1];
        const nums2 = [...testCase.input.nums2];

        solve(nums1, testCase.input.m, nums2, testCase.input.n);

        expect(nums1).toEqual(testCase.expected);
      }
    });
  }
});
