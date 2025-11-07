import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { ClansService, Clan } from './clans.service';
import { PlayersService, Player } from '../players/player.service';


@Component({
  selector: 'app-clan-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './clan-detail.html',
  styleUrls: ['./clan-detail.css']
})
export class ClanDetail {
  private route = inject(ActivatedRoute);
  private clansService = inject(ClansService);
  private playersService = inject(PlayersService);
  private router = inject(Router);

  clanId = Number(this.route.snapshot.paramMap.get('id'));
  clan?: Clan;

  constructor() {
    this.loadClan();
  }

  loadClan() {
    this.clan = this.clansService.getClanById(this.clanId);
  }

  // ✅ pridanie hráča podľa jeho ID
  addPlayerToClan(playerId: number) {
    if (!this.clan) return;

    const player = this.playersService.getPlayerById(playerId);
    if (!player) {
      alert('Player not found.');
      return;
    }

    const success = this.clansService.addMember(this.clan.id, player);

    if (success) {
      this.playersService.setPlayerClan(player.id, this.clan.id);
      this.loadClan();
    } else {
      alert('Cannot add player: clan is full or error.');
    }
  }

  // ✅ odstránenie hráča z clanu
  removePlayer(playerId: number) {
    if (!this.clan) return;
    const player = this.playersService.getPlayerById(playerId);
    if (!player) return;

    this.clansService.removeMember(this.clan.id, playerId);
    this.playersService.setPlayerClan(playerId, undefined);
    this.loadClan();
  }

  // ✅ navigácia na detail hráča
  goToPlayer(playerId: number) {
    this.router.navigate(['/players', playerId]);
  }

  // ✅ zmazanie clanu
  deleteClan() {
    if (!this.clan) return;

    const members = [...(this.clan.members ?? [])];
    members.forEach((player: Player) =>
      this.playersService.setPlayerClan(player.id, undefined)
    );

    this.clansService.deleteClan(this.clan.id);
    this.router.navigate(['/clans']);
  }
}
