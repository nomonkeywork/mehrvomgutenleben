import * as migration_20261218_093222_initial from './20261218_093222_initial';
import * as migration_20261218_094934_live_preview_drafts from './20261218_094934_live_preview_drafts';
import * as migration_20261218_101404_design_theme from './20261218_101404_design_theme';
import * as migration_20261218_110955_booking_requests from './20261218_110955_booking_requests';

export const migrations = [
  {
    up: migration_20261218_093222_initial.up,
    down: migration_20261218_093222_initial.down,
    name: '20261218_093222_initial',
  },
  {
    up: migration_20261218_094934_live_preview_drafts.up,
    down: migration_20261218_094934_live_preview_drafts.down,
    name: '20261218_094934_live_preview_drafts',
  },
  {
    up: migration_20261218_101404_design_theme.up,
    down: migration_20261218_101404_design_theme.down,
    name: '20261218_101404_design_theme',
  },
  {
    up: migration_20261218_110955_booking_requests.up,
    down: migration_20261218_110955_booking_requests.down,
    name: '20261218_110955_booking_requests'
  },
];
