import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NAV_LINKS } from '../../core/constants/navigation';
import { HospitalDataService } from '../../core/services/hospital-data.service';

const SCROLL_SPY_OFFSET_PX = 100;

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'updateActiveSection()' },
})
export class HeaderComponent {
  private readonly hospitalData = inject(HospitalDataService);

  protected readonly navLinks = NAV_LINKS;
  protected readonly hospitalName = this.hospitalData.hospitalName;
  protected readonly tagline = computed(() => this.hospitalData.data()?.tagline ?? '');
  protected readonly menuOpen = signal(false);
  protected readonly activeSection = signal(NAV_LINKS[0].fragment);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected updateActiveSection(): void {
    const scrollPosition = window.scrollY + SCROLL_SPY_OFFSET_PX;
    let current = NAV_LINKS[0].fragment;
    for (const { fragment } of NAV_LINKS) {
      const section = document.getElementById(fragment);
      if (section && section.offsetTop <= scrollPosition) {
        current = fragment;
      }
    }
    this.activeSection.set(current);
  }
}
