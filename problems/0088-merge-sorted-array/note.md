# 0088. Merge Sorted Array

## 題目概述

給定兩個已排序的整數陣列 `nums1` 與 `nums2`，其中 `nums1` 的長度已經保留足夠空間容納 `m + n` 個元素。

`nums1` 只有前 `m` 個元素是有效資料，`nums2` 只有前 `n` 個元素是有效資料。
題目要求將 `nums2` 合併進 `nums1`，並直接修改 `nums1`，讓它最後成為排序後的結果。

## 解法比較

### 解法一：從尾端開始合併

對應檔案：`solutions/two-pointers-from-end.ts`

- 使用三個指標：
  - `nums1Index` 指向 `nums1` 有效區間尾端
  - `nums2Index` 指向 `nums2` 尾端
  - `writeIndex` 指向 `nums1` 最後一格
- 每次比較 `nums1Index` 與 `nums2Index` 指到的值，把較大的值寫到 `writeIndex`。
- 之所以要從尾端開始填，是為了避免覆蓋掉 `nums1` 前面還沒處理的有效元素。
- 如果 `nums2` 還有剩，就繼續補回 `nums1`；如果 `nums1` 還有剩，代表那些元素本來就在正確位置，不需要再搬動。

時間複雜度：`O(m + n)`
空間複雜度：`O(1)`

## 知識點 Check List

- 能解釋為什麼要從尾端開始填，而不是從前面開始。
- 能說出 `writeIndex`、`nums1Index`、`nums2Index` 各自代表什麼。
- 知道如果 `nums2` 已經用完，`nums1` 剩餘元素不需要處理。
