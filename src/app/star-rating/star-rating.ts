import { Component, computed, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-star-rating',
  imports: [TranslocoPipe],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.css',
})
export class StarRating {
  // The average, for example 4.5
  readonly rating = input.required<number>();

  // The number of reviews, shown in brackets (leave it out to hide it)
  readonly count = input<number | null>(null);

  // Five stars: full, half or empty (the rating is rounded to the nearest half)
  readonly stars = computed(() => {
    const value = Math.round(this.rating() * 2) / 2;

    return [1, 2, 3, 4, 5].map((position) => {
      if (value >= position) {
        return 'full';
      }
      return value >= position - 0.5 ? 'half' : 'empty';
    });
  });
}
