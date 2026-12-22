// File: js/menu/start-new-game.js
import { clearSavedState } from './save-state.js';
import { GAME_STATES } from './state-manager.js';

export function executeStartNewGame(ctx) {
  clearSavedState();
  ctx.resetWorldState();
  ctx.hideStartScreen();
  ctx.hidePauseMenu();
  ctx.unlockAudio();
  ctx.stateManager.setState(GAME_STATES.PLAYING);
}
