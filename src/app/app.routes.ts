import { Routes } from '@angular/router';
import { Quests } from './quests/quests'; // uprav podľa tvojich existujúcich paths
import { QuestDetail } from './quests/quest-detail/quest-detail';
import { Players } from './players/players';
import { PlayerDetailComponent } from './players/player-detail.component';
import { Clans } from './clans/clans';
import { ClanDetail } from './clans/clan-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'quests', pathMatch: 'full' },
  { path: 'quests', component: Quests },
  { path: 'quests/:id', component: QuestDetail },

  { path: 'players', component: Players },
  { path: 'players/:id', component: PlayerDetailComponent },

  { path: 'clans', component: Clans },
  { path: 'clans/:id', component: ClanDetail },

  // ... tvoje ďalšie route
];
