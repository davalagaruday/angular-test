import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

import { HospitalData } from '../models/hospital.model';

// Relative URL so the file resolves against <base href> (e.g. /angular-test/ on GitHub Pages).
export const HOSPITAL_DATA_URL = 'assets/data/hospital.json';

const DEFAULT_HOSPITAL_NAME = 'Arvind ENT Hospitals';

@Injectable({ providedIn: 'root' })
export class HospitalDataService {
  private readonly http = inject(HttpClient);
  private readonly loadError = signal(false);

  readonly hasError = this.loadError.asReadonly();

  readonly data = toSignal(
    this.http.get<HospitalData>(HOSPITAL_DATA_URL).pipe(
      catchError((error: unknown) => {
        console.error('Failed to load hospital data', error);
        this.loadError.set(true);
        return of(undefined);
      }),
    ),
  );

  readonly hospitalName = computed(() => this.data()?.name ?? DEFAULT_HOSPITAL_NAME);
}
