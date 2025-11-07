import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PlayersService, Player } from './player.service';

@Component({
  selector: 'app-player-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './player-list.html',
  styleUrls: ['./player-list.css']
})
export class PlayerList {
  private playersService = inject(PlayersService);
  players = this.playersService.getPlayers(); // ✅ signal<Player[]>

  deletePlayer(id: number) {
    this.playersService.deletePlayer(id);
  }
}
