import { Component } from '@angular/core';
import { TopicWheelComponent } from './components/topic-wheel/topic-wheel.component';

@Component({
  selector: 'app-root',
  imports: [TopicWheelComponent],
  template: '<app-topic-wheel />',
})
export class App {}
