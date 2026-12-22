// File: js/menu/quit-game.js
import { saveGameState } from './save-state.js';
import { GAME_STATES } from './state-manager.js';

export function executeQuitGame(ctx) {
  saveGameState(ctx.collectSaveData());
  ctx.silenceAudio?.();
  ctx.hidePauseMenu();
  ctx.showStartScreen(true);
  ctx.stateManager.setState(GAME_STATES.MENU);
}
