import { Component } from '@angular/core';
import { QuestItem } from './quest-item/quest-item';
import { Quest,QuestsService } from './quests.service';

@Component({
  selector: 'app-quests',
  standalone: true,
  imports: [QuestItem],
  templateUrl: './quests.html',
  styleUrls: ['./quests.css']
})
export class Quests {

  constructor(private questsService: QuestsService) {}

  quests = this.questsService.getQuests();

  addQuest() {
    this.questsService.addQuest();
  }

  deleteQuest(id: number) {
    this.questsService.deleteQuest(id);
  }
}