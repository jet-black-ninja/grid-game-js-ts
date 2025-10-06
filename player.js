class Player {
  constructor() {
    this.id = null;
    this.pos = {x: -1, y:-1};
    this.game = null;
    this.eliminated = false;
  }
  static create() {
    return new Player();
  }
  move() {
    if (this.eliminated || !this.game) return;
    const path = this.findPath();
    if (path && path.length > 1) {
      this.pos = [path[1].x, path[1].y];
    } else {
      this.randomMove();
    }
  }
  randomMove() {
    const [x, y] = this.pos;
    const directions = [
      [-1, -1],
      [-1, 0],
      [-1, 1], // top-left, top, top-right
      [0, -1],
      [0, 1], // left, right
      [1, -1],
      [1, 0],
      [1, 1], // bottom-left, bottom, bottom-right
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
    const start = { x: this.pos[0], y: this.pos[1] };
    const goal = this.game.destination;
    const openSet = [start];
    const cameFrom = new Map();
    const gScore = new Map();
    const fScore = new Map();
    gScore.set(`${start.x},${start.y}`, 0);
    fScore.set(`${start.x},${start.y}`, this.heuristic(start, goal));

    while (openSet.length > 0) {
      openSet.sort((a, b) => {
        const fa = fScore.get(`${a.x},${a.y}`) || Infinity;
        const fb = fScore.get(`${b.x},${b.y}`) || Infinity;
        return fa - fb;
      });
      const current = openSet.shift();
      const currentKey = `${current.x},${current.y}`;
      if (current.x === goal.x && current.y === goal.y) {
        return this.reconstructPath(cameFrom, current);
      }

      const neighbors = this.getNeighbors(current);
      for (const neighbor of neighbors) {
        const neighborKey = `${neighbor.x},${neighbor.y}`;
        const tentativeGScore = (gScore.get(currentKey) || Infinity) + 1;

        if (tentativeGScore < (gScore.get(neighborKey) || Infinity)) {
          cameFrom.set(neighborKey, current);
          gScore.set(neighborKey, tentativeGScore);
          fScore.set(
            neighborKey,
            tentativeGScore + this.heuristic(neighbor, goal),
          );

          if (!openSet.some((n) => n.x === neighbor.x && n.y === neighbor.y)) {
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
      const nx = pos.x + dx;
      const ny = pos.y + dy;
      if (this.isValidMove(nx, ny)) {
        neighbors.push({ x: nx, y: ny });
      }
    }
    return neighbors;
  }
  //need a function to check how far the destination .
  heuristic(a, b) {
    return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
  }
  //requied to implement backtracking
  reconstructPath(cameFrom, current) {
    const path = [current];
    let currentKey = `${current.x},${current.y}`;
    while (cameFrom.has(currentKey)) {
      current = cameFrom.get(currentKey);
      path.unshift(current);
      currentKey = `${current.x},${current.y}`;
    }
    return path;
  }
}
export default Player;
