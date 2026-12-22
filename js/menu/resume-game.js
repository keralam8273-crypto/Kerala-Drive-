// File: js/menu/resume-game.js
import { GAME_STATES } from './state-manager.js';

export function executeResumeGame(ctx) {
  ctx.hidePauseMenu();
  ctx.hideStartScreen();
  ctx.unlockAudio();
  ctx.stateManager.setState(GAME_STATES.PLAYING);
}
