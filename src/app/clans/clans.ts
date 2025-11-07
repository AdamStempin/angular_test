import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ClansService } from './clans.service';

@Component({
  selector: 'app-clans',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './clans.html',
  styleUrls: ['./clans.scss']
})
export class Clans {
  private clansService = inject(ClansService);
  clansSignal = this.clansService.getClans();
  router = inject(Router);

  addClan() {
    const id = this.clansService.addClan();
    this.router.navigate(['/clans', id]);
  }

  deleteClan(id: number) {
    this.clansService.deleteClan(id);
  }
}
