import * as migration_20261218_093222_initial from './20261218_093222_initial';
import * as migration_20261218_094934_live_preview_drafts from './20261218_094934_live_preview_drafts';

export const migrations = [
  {
    up: migration_20261218_093222_initial.up,
    down: migration_20261218_093222_initial.down,
    name: '20261218_093222_initial',
  },
  {
    up: migration_20261218_094934_live_preview_drafts.up,
    down: migration_20261218_094934_live_preview_drafts.down,
    name: '20261218_094934_live_preview_drafts'
  },
];
