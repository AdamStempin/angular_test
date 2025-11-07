import { Injectable, signal } from '@angular/core';

export interface Quest {
  id: number;
  title: string;
  description: string;
  xp: number;
}

@Injectable({ providedIn: 'root' })
export class QuestsService {
  // signal namiesto obyčajného poľa
  private quests = signal<Quest[]>([
    { id: 1, title: 'Find the Lost Sword', description: 'Retrieve the legendary sword from the ancient ruins.', xp: 40 },
    { id: 2, title: 'Rescue the Villagers', description: 'Save the villagers captured by goblins.', xp: 120 },
    { id: 3, title: 'Collect Herbs', description: 'Gather 10 healing herbs for the village healer.', xp: 60 }
  ]);

  // getter pre signal (aby komponent mohol použiť)
  getQuests() {
    return this.quests;
  }

  getQuestById(id: number): Quest | undefined {
    return this.quests().find(q => q.id === id);
  }

  addQuest(): void {
    const nextId =
      this.quests().length > 0 ? Math.max(...this.quests().map(q => q.id)) + 1 : 1;
    const newQuest: Quest = {
      id: nextId,
      title: `New Quest ${nextId}`,
      description: 'This is a newly added quest.',
      xp: 10
    };
    // ⚠️ Pri práci s poľom používaj .update()
    this.quests.update(qs => [...qs, newQuest]);
  }

  deleteQuest(id: number): void {
    this.quests.update(qs => qs.filter(q => q.id !== id));
  }
}
