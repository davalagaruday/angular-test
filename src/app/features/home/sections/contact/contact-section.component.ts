import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { ContactInfo } from '../../../../core/models/hospital.model';

@Component({
  selector: 'app-contact-section',
  templateUrl: './contact-section.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSectionComponent {
  readonly contact = input.required<ContactInfo>();
}
