import { inject, Service } from '@angular/core';
import { Company, CompanyFormModel, CompanyName } from '../models/company';
import { toKey } from '../utils/text';
import { Database, DatabaseChanges } from './database';

@Service()
export class CompanyService {
  private readonly database = inject(Database);

  public get(id: string): Promise<Company | null> {
    return this.database.get<Company>('companies', id);
  }

  public async getNames(): Promise<CompanyName[]> {
    const names = await this.database.get<Record<string, CompanyName>>('company_names');
    return Object.values(names ?? {}).sort((a, b) => a.name.localeCompare(b.name, 'lt'));
  }

  /** Ar pavadinimą jau naudoja kita įmonė (ne ownId). */
  public async isNameTaken(name: string, ownId = ''): Promise<boolean> {
    const existing = await this.database.get<CompanyName>('company_names', toKey(name.trim()));
    return existing !== null && existing.id !== ownId;
  }

  /** Įmonės duomenų pakeitimai kartu su pavadinimų indeksu. */
  public changes(id: string, form: CompanyFormModel, previousName = ''): DatabaseChanges {
    const name = form.company_name.trim();
    const changes: DatabaseChanges = {
      [`companies/${id}/company_name`]: name,
      [`companies/${id}/company_code`]: Number(form.company_code),
      [`companies/${id}/address`]: form.address.trim() || null,
      [`companies/${id}/email`]: form.email || null,
      [`companies/${id}/phone`]: form.phone || null,
      [`company_names/${toKey(name)}`]: { id, name },
    };
    if (previousName && toKey(previousName) !== toKey(name)) {
      changes[`company_names/${toKey(previousName)}`] = null;
    }
    return changes;
  }
}
