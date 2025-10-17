import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { QuestsService } from '../quests.service';
import { Quest } from '../quests.service';

@Component({
  selector: 'app-quest-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quest-detail.html',
  styleUrls: ['./quest-detail.css']
})
export class QuestDetail {
  route: ActivatedRoute = inject(ActivatedRoute);
  quest: Quest;
  constructor() {
    const questId = this.route.snapshot.paramMap.get('id');
    const questsService = inject(QuestsService);
    this.quest = questsService.getQuestById(Number(questId));
    console.log('Quest detail for ID:', questId, this.quest);
  }
}