import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { App } from './app/app';
import { Home } from './app/home/home';
import { Quests } from './app/quests/quests';
import { QuestDetail } from './app/quests/quest-detail/quest-detail';
import { appConfig } from './app/app.config';
import { PlayerDetailComponent } from './app/players/player-detail.component';
import { ClanDetail } from './app/clans/clan-detail.component';
import { Players } from './app/players/players';
import { Clans } from './app/clans/clans';

const routes: Routes = [
  { path: '', component: Home },
  { path: 'quests', component: Quests },
  { path: 'quests/:id', component: QuestDetail },
  { path: 'player', component: Players },
  { path: 'player/:id', component: PlayerDetailComponent },
  { path: 'clans', component: Clans },
  { path: 'clans/:id', component: ClanDetail },
  { path: '**', redirectTo: '/home' }
];

bootstrapApplication(App, {
  providers: [provideRouter(routes)]
}).catch(err => console.error(err));
