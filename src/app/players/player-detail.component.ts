import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PlayersService } from './player.service';
import { QuestsService } from '../quests/quests.service';


@Component({
  selector: 'app-player-detail',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './player-detail.html',
  styleUrls: ['./player-detail.css']
  
})
export class PlayerDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  public playersService = inject(PlayersService);
  public questsService = inject(QuestsService);

  playerId = Number(this.route.snapshot.paramMap.get('id'));
  player = this.playersService.getPlayerById(this.playerId);

  // vráti pole Quest objektov pre tento player (bez použitia signálu v šablóne)
  getPlayerQuests() {
    if (!this.player) return [];
    // questsService.getQuests() vracia signal -> zavoláme ju: this.questsService.getQuests()()
    const questsSignal = this.questsService.getQuests();
    return questsSignal().filter(q => this.player!.questIds.includes(q.id));
  }

  goBack() {
    this.router.navigate(['/players']);
  }
}
