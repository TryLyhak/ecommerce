import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TranslocoPipe } from '@jsverse/transloco';
@Component({
  selector: 'app-slider',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './slider.html',
  styleUrl: './slider.css',
})
export class Slider {}
