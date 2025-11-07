import { Component, OnInit, OnDestroy, computed } from '@angular/core';
import { QuestItem } from './quest-item/quest-item';
import { QuestsService } from './quests.service';
import { RouterModule } from "@angular/router";

@Component({
  selector: 'app-quests',
  standalone: true,
  imports: [QuestItem, RouterModule],
  templateUrl: './quests.html',
  styleUrls: ['./quests.css']
})
export class Quests implements OnInit, OnDestroy {

  quests = this.questsService.getQuests(); // signal
  questCount = computed(() => this.quests().length); // počet questov

  constructor(private questsService: QuestsService) {}

  addQuest() {
    this.questsService.addQuest();
  }

  deleteQuest(id: number) {
    this.questsService.deleteQuest(id);
  }

  ngOnInit() {
    console.log('Quests component initialized.');
  }

  ngOnDestroy() {
    console.log('Quests component destroyed.');
  }
}
