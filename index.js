/**
 * A game with n x m grid (chosen at the start)

 A random destination is generated which coordinates will be informed to all players

 A new player joins, they will be spawned at a random location

 Once someone reaches destination, that player wins and game ends

 If Two player ends up on same coordinates, both are eliminated.

 Every player can move one square every 5 seconds diagonally, horizontally and vertically.

 Max player number < empty grid spots

 New player can be added after a game starts
 */
/** My plan
 * create game class which will hold map, fill map with obstacles , and one destination at random,
 *
 */
import Game from "./game.js";
import Player from "./player.js";

const game1 = Game.create(3, 4);
const game2 = Game.create(4, 4);

const playerA = Player.create();
const playerB = Player.create();
const playerC = Player.create();
const playerD = Player.create();

game1.addPlayer(playerA);
game1.addPlayer(playerB);
game2.addPlayer(playerC);
game2.addPlayer(playerD);

game1.start();
game2.start();
