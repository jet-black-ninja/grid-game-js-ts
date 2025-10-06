class Player {
  constructor() {
    this.id = null;
    this.pos = [-1, -1];
    this.game = null;
    this.eliminated = false;
  }
  static create() {
    return new Player();
  }
  move() {
    if (this.eliminated || !this.game) return;
    // if (!Array.isArray(this.game.destination) || this.game.destination.length !== 2) {
    //   this.randomMove();
    //   return;
    // }
    const path = this.findPath();
    if (path && path.length > 1) {
      this.pos = [path[1][0], path[1][1]];
    } else {
      this.randomMove();
    }
  }
  randomMove() {
    const [x, y] = this.pos;
    const directions = [
      [-1, -1],
      [-1, 0],
      [-1, 1],
      [0, -1],
      [0, 1],
      [1, -1],
      [1, 0],
      [1, 1],
    ];
    const shuffled = directions.sort(() => Math.random() - 0.5);
    for (const [dx, dy] of shuffled) {
      const nx = x + dx;
      const ny = y + dy;
      if (this.isValidMove(nx, ny)) {
        this.pos = [nx, ny];
        return;
      }
    }
    console.log(`${this.id} cannot move!`);
  }
  isValidMove(x, y) {
    if (x < 0 || x >= this.game.n || y < 0 || y >= this.game.m) {
      return false;
    }
    const cell = this.game.map[x][y];
    return cell === 0 || cell === "X";
  }
  findPath() {
    const start = [this.pos[0], this.pos[1]];
    const goal = this.game.destination;
    if (!Array.isArray(goal) || goal.length !== 2) return null;
    const openSet = [start];
    const cameFrom = new Map();
    const gScore = new Map();
    const fScore = new Map();
    gScore.set(`${start[0]},${start[1]}`, 0);
    fScore.set(`${start[0]},${start[1]}`, this.heuristic(start, goal));
    while (openSet.length > 0) {
      openSet.sort((a, b) => {
        const fa = fScore.get(`${a[0]},${a[1]}`) || Infinity;
        const fb = fScore.get(`${b[0]},${b[1]}`) || Infinity;
        return fa - fb;
      });
      const current = openSet.shift();
      const currentKey = `${current[0]},${current[1]}`;
      if (current[0] === goal[0] && current[1] === goal[1]) {
        return this.reconstructPath(cameFrom, current);
      }
      const neighbors = this.getNeighbors(current);
      for (const neighbor of neighbors) {
        const neighborKey = `${neighbor[0]},${neighbor[1]}`;
        const tentativeGScore = (gScore.get(currentKey) || Infinity) + 1;
        if (tentativeGScore < (gScore.get(neighborKey) || Infinity)) {
          cameFrom.set(neighborKey, current);
          gScore.set(neighborKey, tentativeGScore);
          fScore.set(
            neighborKey,
            tentativeGScore + this.heuristic(neighbor, goal),
          );
          if (!openSet.some((n) => n[0] === neighbor[0] && n[1] === neighbor[1])) {
            openSet.push(neighbor);
          }
        }
      }
    }
    return null;
  }
  getNeighbors(pos) {
    const neighbors = [];
    const directions = [
      [-1, -1],
      [-1, 0],
      [-1, 1],
      [0, -1],
      [0, 1],
      [1, -1],
      [1, 0],
      [1, 1],
    ];
    for (const [dx, dy] of directions) {
      const nx = pos[0] + dx;
      const ny = pos[1] + dy;
      if (this.isValidMove(nx, ny)) {
        neighbors.push([nx, ny]);
      }
    }
    return neighbors;
  }
  heuristic(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b)) return Infinity;
    return Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));
  }
  reconstructPath(cameFrom, current) {
    const path = [current];
    let currentKey = `${current[0]},${current[1]}`;
    while (cameFrom.has(currentKey)) {
      current = cameFrom.get(currentKey);
      path.unshift(current);
      currentKey = `${current[0]},${current[1]}`;
    }
    return path;
  }
}
export default Player;
