export function merge(
  nums1: number[],
  m: number,
  nums2: number[],
  n: number,
): void {
  let writeIndex = m + n - 1;
  let nums1Index = m - 1;
  let nums2Index = n - 1;

  while (nums1Index >= 0 && nums2Index >= 0) {
    const value1 = nums1[nums1Index]!;
    const value2 = nums2[nums2Index]!;

    if (value1 > value2) {
      nums1[writeIndex] = value1;
      nums1Index--;
    } else {
      nums1[writeIndex] = value2;
      nums2Index--;
    }

    writeIndex--;
  }

  // nums1 剩餘元素不需要處理
  // 只有 nums2 剩餘元素需要補回 nums1
  while (nums2Index >= 0) {
    nums1[writeIndex] = nums2[nums2Index]!;
    nums2Index--;
    writeIndex--;
  }
}
