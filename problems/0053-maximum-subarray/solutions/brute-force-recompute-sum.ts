function getSubarraySum(nums: number[], start: number, end: number): number {
  let total = 0;

  for (let i = start; i <= end; i++) {
    total += nums[i]!;
  }

  return total;
}

export function maxSubArray(nums: number[]): number {
  let maxSum = nums[0]!;

  for (let start = 0; start < nums.length; start++) {
    for (let end = start; end < nums.length; end++) {
      maxSum = Math.max(maxSum, getSubarraySum(nums, start, end));
    }
  }

  return maxSum;
}
