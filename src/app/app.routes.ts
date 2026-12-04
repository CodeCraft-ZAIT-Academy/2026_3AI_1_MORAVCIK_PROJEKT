import { Routes } from '@angular/router';
import { GameList } from './games/components/game-list/game-list';
import { GameDetailPage } from './games/components/game-detail-page/game-detail-page';

export const routes: Routes = [
  { path: '', component: GameList },
  { path: 'game/:appId', component: GameDetailPage },
];