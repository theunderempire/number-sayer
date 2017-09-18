import { Component } from '@angular/core';
import {NumberTalker} from './number-talker';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Number Talker';
  numberInput = 1;

  talker: NumberTalker;
  numberOutput: string;

  constructor() {
    this.talker = new NumberTalker();
    this.numberOutput = this.talker.talkIt(this.numberInput || 0);
  }

  convertToEnglish() {
    this.numberOutput = this.talker.talkIt(this.numberInput || 0);
  }
}
