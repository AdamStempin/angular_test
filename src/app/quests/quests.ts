import { Component, OnInit, OnDestroy } from '@angular/core';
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
  constructor(private questsService: QuestsService) {}

  quests = this.questsService.getQuests();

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
  export interface Quest {
    id: number;
    name: string;
    description: string;
    reward: string;
    imageUrl?: string;
    difficulty?: 'Easy' | 'Medium' | 'Hard';
  }
  

