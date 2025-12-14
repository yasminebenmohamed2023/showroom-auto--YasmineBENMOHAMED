import { Component } from '@angular/core';
import { SearchBarComponent } from '../search-bar/search-bar';

@Component({
  selector: 'app-head-bar',
  imports: [SearchBarComponent],
  standalone: true,
  templateUrl: './head-bar.html',
  styleUrls: ['./head-bar.css'],
})
export class HeadBar {

}
