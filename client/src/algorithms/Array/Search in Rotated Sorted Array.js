export const searchRotatedSteps = (nums, target) => {
  const steps = [];
  let low = 0;
  let high = nums.length - 1;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);

    steps.push({
      code: `int mid = ${mid};`,
      text: `Checking index ${mid} (value: ${nums[mid]}). Target is ${target}.`,
      state: { low, mid, high, value: nums[mid] }
    });

    if (nums[mid] === target) {
      steps.push({
        code: "return mid;",
        text: `Target ${target} found at index ${mid}!`,
        state: { low, mid, high, found: true }
      });
      return steps;
    }

    // Left side is sorted
    if (nums[low] <= nums[mid]) {
      if (target >= nums[low] && target < nums[mid]) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    } 
    // Right side is sorted
    else {
      if (target > nums[mid] && target <= nums[high]) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    steps.push({
      code: `Adjusting range: low=${low}, high=${high}`,
      text: "Narrowing down the search space based on sorted halves.",
      state: { low, high }
    });
  }

  return steps;
};