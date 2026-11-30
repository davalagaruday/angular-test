import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { HospitalDataService } from '../../core/services/hospital-data.service';
import { AboutSectionComponent } from './sections/about/about-section.component';
import { ContactSectionComponent } from './sections/contact/contact-section.component';
import { DoctorsSectionComponent } from './sections/doctors/doctors-section.component';
import { HeroSectionComponent } from './sections/hero/hero-section.component';
import { ServicesSectionComponent } from './sections/services/services-section.component';

@Component({
  selector: 'app-home',
  imports: [
    HeroSectionComponent,
    AboutSectionComponent,
    ServicesSectionComponent,
    DoctorsSectionComponent,
    ContactSectionComponent,
  ],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private readonly hospitalData = inject(HospitalDataService);

  protected readonly data = this.hospitalData.data;
  protected readonly hasError = this.hospitalData.hasError;
}
