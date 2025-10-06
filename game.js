class Game {
  constructor(n, m) {
    this.m = m;
    this.n = n;
    this.map = this.generateMap(n, m);
    this.players = [];
    this.isRunning = false;
    this.gameInterval = null;
  }
  static create(n, m) {
    return new Game(n, m);
  }
  generateMap(n, m) {
    //generate map
    let temp = Array.from({ length: n }, () =>
      Array.from({ length: m }, () => 0),
    );
    //generate goal
    const goal = this.getRandom(n, m);
    this.destination = goal; // goal is now [x, y]
      console.log(`${this.destination} is the destination`)
    temp[goal[0]][goal[1]] = "X";
    // generate obstacles
    const obstacleCount = Math.floor((n * m) / 8); // 1/4 of of the blocks should be obstacles
    let placed = 0;
    while (placed < obstacleCount) {
      const pos = this.getRandom(n, m);
      if (temp[pos[0]][pos[1]] === 0) {
        temp[pos[0]][pos[1]] = "#";
        placed++;
      }
    }
    return temp;
  }
  printMap() {
    console.log("\n====[Game Map]====");
    for (let i = 0; i < this.map.length; i++) {
      let row = "";
      for (let j = 0; j < this.map[i].length; j++) {
        const cell = this.map[i][j];
        row += (cell === 0 ? "." : cell) + " ";
      }
      console.log(row);
    }
    console.log("================\n");
  }
  getRandom(n, m) {
    const x = Math.floor(Math.random() * n);
    const y = Math.floor(Math.random() * m);
    return [x, y]; // return as array
  }
  addPlayer(player) {
    if (this.players.length >= this.n * this.m - (1 + (this.m * this.n) / 8)) {
      console.log("Cannot add any more players, grid is full");
      return null;
    }
    let x, y;
    while (true) {
      const pos = this.getRandom(this.n, this.m);
      if (this.map[pos[0]][pos[1]] === 0) {
        x = pos[0];
        y = pos[1];
        break;
      }
    }
    player.id = `P${this.players.length + 1}`;
    player.pos = [x, y];
    player.game = this;
    this.map[x][y] = player.id;
    this.players.push(player);

    console.log(`${player.id} joined at (${x}, ${y})`);
    return { x, y };
  }

  start() {
    if (this.isRunning) {
      console.log("Game already running");
      return;
    }
    this.isRunning = true;
    console.log("Game Started");
    this.printMap();
    this.gameInterval = setInterval(() => {
      this.tick();
    }, 5000);
  }
  tick() {
    if (!this.isRunning) return;
    if (!Array.isArray(this.destination) || this.destination.length !== 2) {
      console.warn("Game destination is not set! Skipping tick.");
      return;
    }
    const activePlayers = this.players.filter((p) => !p.eliminated);
    if (activePlayers.length === 0) {
      console.log("No players left! game over.");
      this.stop();
      return;
    }
    const moves = new Map();
    for (const player of activePlayers) {
      const oldPos = [...player.pos];
      player.move();
      const newPos = player.pos;
      // check if change in new position
      if (newPos[0] !== oldPos[0] || newPos[1] !== oldPos[1]) {
        //clearing old position
        if (this.map[oldPos[0]][oldPos[1]] === player.id) {
          this.map[oldPos[0]][oldPos[1]] = 0;
        }

        const key = `${newPos[0]},${newPos[1]}`;
        if (!moves.has(key)) {
          moves.set(key, []);
        }
        moves.get(key).push(player);
      }
    }
    //with moves, we check for wins and collisions
    for (const [posKey, playersAtPos] of moves.entries()) {
      const [x, y] = posKey.split(",").map(Number);
      if (x === this.destination[0] && y === this.destination[1]) {
        console.log(`\n ${playersAtPos[0].id} won.`);
        this.stop();
        return;
      }
      if (playersAtPos.length > 1) {
        console.log(
          `Collision at (${x},${y})! ${playersAtPos.map((p) => p.id).join(", ")} eliminated.`,
        );
        for (const player of playersAtPos) {
          player.eliminated = true;
        }
        this.map[x][y] = 0;
      } else {
        this.map[x][y] = playersAtPos[0].id;
      }
    }
    this.printMap();
  }
  stop() {
    this.isRunning = false;
    if (this.gameInterval) {
      clearInterval(this.gameInterval);
      this.gameInterval = null;
    }
    console.log("Game Stopped");
  }
}
export default Game;
