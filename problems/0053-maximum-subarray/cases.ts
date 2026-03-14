export type MaximumSubarrayCase = {
  input: {
    nums: [number, ...number[]];
  };
  expected: number;
};

export const cases: MaximumSubarrayCase[] = [
  {
    input: {
      nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
    },
    expected: 6,
  },
  {
    input: {
      nums: [1],
    },
    expected: 1,
  },
  {
    input: {
      nums: [5, 4, -1, 7, 8],
    },
    expected: 23,
  },
];
