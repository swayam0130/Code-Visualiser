const fs = require("fs");
const path = require("path");

// ✅ All topics EXCEPT Array
const topicQuestions = {
  "Binary Search": [
    { id: "#704", title: "Binary Search" },
    { id: "#034", title: "First and Last Position" },
    { id: "#162", title: "Find Peak Element" },
    { id: "#153", title: "Find Minimum in Rotated Array" },
    { id: "#004", title: "Median of Two Sorted Arrays" }
  ],
  "Bit Manipulation": [
    { id: "#338", title: "Counting Bits" },
    { id: "#268", title: "Missing Number" },
    { id: "#231", title: "Power of Two" },
    { id: "#136", title: "Single Number" },
    { id: "#078", title: "Subsets" }
  ],
  "Breadth-First-Search": [
    { id: "#102", title: "Binary Tree Level Order Traversal" },
    { id: "#207", title: "Course Schedule" },
    { id: "#200", title: "Number of Islands" },
    { id: "#1091", title: "Shortest Path in Binary Matrix" },
    { id: "#127", title: "Word Ladder" }
  ],
  "Depth-First-Search": [
    { id: "#1448", title: "Count Good Nodes" },
    { id: "#1020", title: "Number of Enclaves" },
    { id: "#547", title: "Number of Provinces" },
    { id: "#695", title: "Max Area of Island" },
    { id: "#078", title: "Subsets" }
  ],
  "Dynamic Programming": [
    { id: "#070", title: "Climbing Stairs" },
    { id: "#509", title: "Fibonacci Number" },
    { id: "#198", title: "House Robber" },
    { id: "#1143", title: "Longest Common Subsequence" },
    { id: "#062", title: "Unique Paths" }
  ],
  "Graph Theory": [
    { id: "#133", title: "Clone Graph" },
    { id: "#210", title: "Course Schedule II" },
    { id: "#310", title: "Minimum Height Trees" },
    { id: "#743", title: "Network Delay Time" },
    { id: "#886", title: "Possible Bipartition" }
  ],
  "Greedy": [
    { id: "#011", title: "Container With Most Water" },
    { id: "#055", title: "Jump Game" },
    { id: "#179", title: "Largest Number" },
    { id: "#409", title: "Longest Palindrome" },
    { id: "#044", title: "Wildcard Matching" }
  ],
  "Hash Table": [
    { id: "#012", title: "Integer to Roman" },
    { id: "#128", title: "Longest Consecutive Sequence" },
    { id: "#073", title: "Set Matrix Zeroes" },
    { id: "#037", title: "Sudoku Solver" },
    { id: "#001", title: "Two Sum" }
  ],
  "LinkedList": [
    { id: "#021", title: "Merge Two Sorted Lists" },
    { id: "#086", title: "Partition List" },
    { id: "#019", title: "Remove Nth Node From End" },
    { id: "#061", title: "Rotate List" },
    { id: "#024", title: "Swap Nodes in Pairs" }
  ],
  "Math": [
    { id: "#089", title: "Gray Code" },
    { id: "#043", title: "Multiply Strings" },
    { id: "#009", title: "Palindrome Number" },
    { id: "#344", title: "Reverse String" },
    { id: "#069", title: "Sqrt(x)" }
  ],
  "Matrix": [
    { id: "#064", title: "Minimum Path Sum" },
    { id: "#048", title: "Rotate Image" },
    { id: "#054", title: "Spiral Matrix" },
    { id: "#036", title: "Valid Sudoku" },
    { id: "#079", title: "Word Search" }
  ],
  "String": [
    { id: "#2124", title: "Check Balanced String" },
    { id: "#2011", title: "Hash Divided String" },
    { id: "#2151", title: "Maximum Scored Words" },
    { id: "#2259", title: "Sort Vowels in String" },
    { id: "#709", title: "To Lower Case" }
  ],
  "Tree": [
    { id: "#1038", title: "Binary Search Tree to Greater Sum Tree" },
    { id: "#144", title: "Binary Tree Preorder Traversal" },
    { id: "#654", title: "Maximum Binary Tree" },
    { id: "#2322", title: "Minimum Score After Removal" },
    { id: "#700", title: "Search in a Binary Search Tree" }
  ],
  "Two Pointers": [
    { id: "#2122", title: "Largest Sequence Repeated K Times" },
    { id: "#1768", title: "Merge Strings Alternately" },
    { id: "#763", title: "Partition Labels" },
    { id: "#2439", title: "Reverse String Prefix" },
    { id: "#042", title: "Trapping Rain Water" }
  ]
};

// 🎯 TARGET DIRECTORY
const baseDir = path.join(__dirname, "client", "src", "algorithms");

fs.mkdirSync(baseDir, { recursive: true });

Object.entries(topicQuestions).forEach(([topic, questions]) => {
  const topicFolder = topic.replace(/[^a-zA-Z0-9]/g, "_");
  const topicPath = path.join(baseDir, topicFolder);

  fs.mkdirSync(topicPath, { recursive: true });

  questions.forEach((q, index) => {
    const fileName = `${index + 1}_${q.title.replace(/[^a-zA-Z0-9]/g, "_")}.js`;
    const filePath = path.join(topicPath, fileName);

    const fileContent = `// ${q.title}
// ID: ${q.id}
// Topic: ${topic}

export function ${q.title.replace(/[^a-zA-Z0-9]/g, "")}() {
  const steps = [];

  // 👉 Add visualization logic here

  return steps;
}
`;

    fs.writeFileSync(filePath, fileContent);
  });
});

console.log("🔥 All topics (except Array) generated successfully!");