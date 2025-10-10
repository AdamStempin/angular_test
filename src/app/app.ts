import { Component } from '@angular/core';
import { Quests } from './quests/quests';
import { HeaderComponent } from "src/header/header"; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Quests, HeaderComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  showQuests = true; 

  toggleQuests() {
    this.showQuests = !this.showQuests;
  }
}