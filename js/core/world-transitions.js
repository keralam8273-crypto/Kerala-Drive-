// File: js/core/world-transitions.js
// Handles seamless Land <-> Sea transitions (sinking car -> Ship prompt, Ship -> shore Car prompt)
export function createWorldTransitions(callbacks) {
  let state = 'normal'; // 'normal' | 'sinking' | 'boarding_ready' | 'ashore_ready'
  let sinkProgress = 0;

  function reset() {
    state = 'normal';
    sinkProgress = 0;
  }

  function update(vehicleState, biomeId, dt) {
    const isSeaBiome = biomeId === 'sea-side' || biomeId === 'backwater-village' || biomeId === 'harbour';
    const waterEdgeX = isSeaBiome ? -18 : -160;
    const isBoat = !!vehicleState.spec.isBoat;

    if (!isBoat && isSeaBiome && vehicleState.position.x < waterEdgeX) {
      if (state === 'normal') {
        state = 'sinking';
        sinkProgress = 0;
        callbacks.onNotify?.('Coastal Transition', 'Your vehicle entered the Arabian Sea. A Ship is approaching nearby.');
      }
      if (state === 'sinking') {
        sinkProgress = Math.min(1, sinkProgress + dt * 0.45);
        vehicleState.speed *= 0.9;
        vehicleState.position.y = -sinkProgress * 1.9;
        if (sinkProgress > 0.55) {
          state = 'boarding_ready';
          callbacks.onPrompt?.('Ship has arrived alongside you.', 'Board Ship', () => {
            reset();
            callbacks.onBoardShip?.();
          });
        }
      }
    } else if (isBoat && vehicleState.position.x > -14 && isSeaBiome) {
      if (state === 'normal') {
        state = 'ashore_ready';
        vehicleState.speed *= 0.4;
        callbacks.onPrompt?.('Shoreline reached. A Car is waiting on the road.', 'Switch to Car', () => {
          reset();
          callbacks.onReturnToCar?.();
        });
      }
    } else if (!isBoat && state !== 'normal' && vehicleState.position.x >= waterEdgeX + 2) {
      reset();
      callbacks.onClearPrompt?.();
    } else if (isBoat && state === 'ashore_ready' && vehicleState.position.x < -20) {
      reset();
      callbacks.onClearPrompt?.();
    }
  }

  return { update, reset, getState: () => state };
}
