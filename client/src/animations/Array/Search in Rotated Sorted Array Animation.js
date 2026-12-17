export const getSearchRotatedAnimationSteps = (nums, target) => {
  const steps = [];
  let low = 0, high = nums.length - 1;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    
    steps.push({
      code: "mid",
      explanation: `Calculated mid index: ${mid} (Value: ${nums[mid]})`,
      state: { low, mid, high, diffText: `Mid: index ${mid}, val ${nums[mid]}` }
    });

    if (nums[mid] === target) {
      steps.push({
        code: "return",
        explanation: "Target located!",
        isFound: true,
        state: { mid, diffText: `Found at index: ${mid}` }
      });
      return steps;
    }

    // Logic for narrowing high/low...
    const leftSorted = nums[low] <= nums[mid];
    if (leftSorted) {
      if (target >= nums[low] && target < nums[mid]) high = mid - 1;
      else low = mid + 1;
    } else {
      if (target > nums[mid] && target <= nums[high]) low = mid + 1;
      else high = mid - 1;
    }

    steps.push({
      code: "adjust",
      explanation: "Recalculating search boundaries.",
      state: { low, high, diffText: `Range: [${low} ... ${high}]` }
    });
  }
  return steps;
};