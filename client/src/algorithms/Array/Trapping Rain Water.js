export const trapRainWaterSteps = (height) => {
  const steps = [];
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0;
  let totalWater = 0;

  while (left < right) {
    steps.push({
      code: `left: ${left}, right: ${right}`,
      text: `Comparing wall heights at ends. Current Total: ${totalWater}`,
      state: { left, right, leftMax, rightMax, totalWater }
    });

    if (height[left] < height[right]) {
      if (height[left] >= leftMax) {
        leftMax = height[left];
      } else {
        totalWater += leftMax - height[left];
      }
      left++;
    } else {
      if (height[right] >= rightMax) {
        rightMax = height[right];
      } else {
        totalWater += rightMax - height[right];
      }
      right--;
    }
  }

  steps.push({
    code: "return totalWater;",
    text: `Final calculation complete. Total trapped water: ${totalWater} units.`,
    state: { totalWater }
  });

  return steps;
};