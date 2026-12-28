import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

/** Pakeitimai pagal kelią nuo duombazės šaknies; null reikšmė ištrina įrašą. */
export type DatabaseChanges = Record<string, unknown>;

@Service()
export class Database {
  private readonly http = inject(HttpClient);

  public get<T>(...path: string[]): Promise<T | null> {
    return firstValueFrom(this.http.get<T | null>(this.url(path)));
  }

  /** Visi pakeitimai įrašomi kartu arba neįrašomas nė vienas. */
  public async update(changes: DatabaseChanges): Promise<void> {
    await firstValueFrom(this.http.patch(this.url([]), changes));
  }

  private url(path: string[]): string {
    return `${environment.apiUrl}/${path.map(encodeURIComponent).join('/')}.json`;
  }
}
