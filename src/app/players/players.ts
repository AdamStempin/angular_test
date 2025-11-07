import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PlayersService } from './player.service';

@Component({
  selector: 'app-players',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './player.html',
  styleUrls: ['./players.css']
})
export class Players {
  players = this.playersService.getPlayers();

  constructor(private playersService: PlayersService) {}

  addPlayer() {
    this.playersService.addPlayer();
  }

  deletePlayer(id: number) {
    this.playersService.deletePlayer(id);
  }
}
