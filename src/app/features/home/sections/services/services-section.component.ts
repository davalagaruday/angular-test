import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { MedicalService } from '../../../../core/models/hospital.model';

@Component({
  selector: 'app-services-section',
  templateUrl: './services-section.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesSectionComponent {
  readonly services = input.required<MedicalService[]>();
}
