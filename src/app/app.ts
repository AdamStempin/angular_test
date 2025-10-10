import { Component } from '@angular/core';
import { Quests } from './quests/quests'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Quests],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  showQuests = true; 

  toggleQuests() {
    this.showQuests = !this.showQuests;
  }
}