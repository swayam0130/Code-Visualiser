const detectBugs = (algorithm, input, userSteps, correctSteps) => {
  const bugs = [];

  if (!userSteps || userSteps.length === 0) {
    bugs.push("No steps provided");
    return bugs;
  }

  // Compare step-by-step
  for (let i = 0; i < correctSteps.length; i++) {
    if (JSON.stringify(userSteps[i]) !== JSON.stringify(correctSteps[i])) {
      bugs.push(`Mismatch at step ${i + 1}`);
      break;
    }
  }

  // Algorithm-specific checks
  if (algorithm === "factorial" && Number(input) < 0) {
    bugs.push("Factorial of negative number is not defined");
  }

  if (algorithm === "prime" && Number(input) <= 1) {
    bugs.push("Numbers ≤ 1 are not prime");
  }

  return bugs;
};

module.exports = { detectBugs };