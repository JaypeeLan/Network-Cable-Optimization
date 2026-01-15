
class DisjointSet {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]); // Path compression
    }
    return this.parent[x];
  }

  union(x, y) {
    const rootX = this.find(x);
    const rootY = this.find(y);

    if (rootX === rootY) return false;

    if (this.rank[rootX] < this.rank[rootY]) {
      this.parent[rootX] = rootY;
    } else if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
    } else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }
    return true;
  }
}


function kruskalMST(vertices, edges) {
  const ds = new DisjointSet(vertices);
  const mst = [];
  let totalCost = 0;

  // Sort edges by weight
  edges.sort((a, b) => a.weight - b.weight);

  for (const edge of edges) {
    if (ds.union(edge.from, edge.to)) {
      mst.push(edge);
      totalCost += edge.weight;
    }
  }

  return { mst, totalCost };
}

const vertices = 5; // Computers labeled 0 - 4

let edges = [
  { from: 0, to: 1, weight: 4 },
  { from: 0, to: 2, weight: 2 },
  { from: 1, to: 2, weight: 5 },
  { from: 1, to: 3, weight: 10 },
  { from: 2, to: 3, weight: 3 },
  { from: 3, to: 4, weight: 7 },
  { from: 2, to: 4, weight: 8 }
];


const result = kruskalMST(vertices, edges);


console.log("Selected Cable Connections (MST):");
result.mst.forEach(edge => {
  console.log(`Computer ${edge.from} ↔ Computer ${edge.to} (Cost: ${edge.weight})`);
});

console.log("Total Network Cost:", result.totalCost);

