import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  protected readonly projectName = 'Angular TP';
  protected readonly authors = ['Rayane ben Abdelhamid'];
}
