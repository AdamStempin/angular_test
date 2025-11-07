import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { QuestsService, Quest } from '../quests.service';

@Component({
  selector: 'app-quest-detail',
  standalone: true,
  imports: [CommonModule , RouterModule],
  templateUrl: './quest-detail.html',
  styleUrls: ['./quest-detail.css']
})
export class QuestDetail {
  private route = inject(ActivatedRoute);
  private questsService = inject(QuestsService);

  quest?: Quest;

  constructor() {
    const questId = Number(this.route.snapshot.paramMap.get('id'));
    this.quest = this.questsService.getQuestById(questId);

    if (!this.quest) {
      console.warn(`Quest s ID ${questId} nebol nájdený.`);
    } else {
      console.log('Quest detail pre ID:', questId, this.quest);
    }
  }
}
