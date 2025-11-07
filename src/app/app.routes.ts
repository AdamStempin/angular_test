// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { PlayerDetailComponent } from './players/player-detail.component';
import { ClanDetail } from './clans/clan-detail.component';
import { QuestDetail } from './quests/quest-detail/quest-detail';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'players', component: PlayerDetailComponent },
  { path: 'clans', component: ClanDetail },
  { path: 'quests', component: QuestDetail },
  { path: '**', redirectTo: '/home' }
];
