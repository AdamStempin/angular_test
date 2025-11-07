import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClansService } from './clans.service'; 

@Component({
  selector: 'app-player-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './clan-list.html',
  styleUrls: ['./clan-list.css']
})
export class ClanList {
  clanservice = inject(ClansService);
  clans = this.clanservice.getClans();
}
