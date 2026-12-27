// Emberwatch entry point.
// The game engine (src/game/emberwatch.js) is a self-contained bundle that
// creates its own React root on #root, and its styles live in src/game/game.css.
// App.tsx is kept as the React shell placeholder; the engine mounts itself.
import "./game/game.css";
import "./game/emberwatch.js";
