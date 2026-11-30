import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NAV_LINKS } from '../../core/constants/navigation';
import { HospitalDataService } from '../../core/services/hospital-data.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  private readonly hospitalData = inject(HospitalDataService);

  protected readonly navLinks = NAV_LINKS;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly hospitalName = this.hospitalData.hospitalName;
  protected readonly contact = computed(() => this.hospitalData.data()?.contact);
}
