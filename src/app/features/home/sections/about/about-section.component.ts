import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { AboutContent } from '../../../../core/models/hospital.model';

@Component({
  selector: 'app-about-section',
  imports: [NgOptimizedImage],
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSectionComponent {
  readonly content = input.required<AboutContent>();
}
