import { inject, Service } from '@angular/core';
import { consts } from '../consts';
import { Company, CompanyFormModel } from '../models/company';
import { Employee, EmployeeFormModel } from '../models/employee';
import { AppError } from '../utils/errors';
import { AuthService } from './auth-service';
import { CompanyService } from './company-service';
import { Database } from './database';

export interface Account {
  employee: Employee;
  company: Company;
}

export interface Registration {
  email: string;
  password: string;
  employee: EmployeeFormModel;
  /** Esamos įmonės id arba naujos įmonės duomenys. */
  company: string | CompanyFormModel;
}

/** Prisijungusio vartotojo darbuotojo profilis kartu su jo įmone. */
@Service()
export class AccountService {
  private readonly auth = inject(AuthService);
  private readonly database = inject(Database);
  private readonly companies = inject(CompanyService);

  public async login(email: string, password: string): Promise<void> {
    const session = await this.auth.authenticate('signInWithPassword', email, password);
    try {
      const employee = await this.database.get<Employee>('employees', session.uid);
      if (!employee) throw new AppError(consts.PROFILE_NOT_FOUND);
      // Adresas galėjo pasikeisti patvirtinus jį laiške.
      if (employee.email !== session.email) {
        await this.database.update({ [`employees/${session.uid}/email`]: session.email });
      }
      this.auth.setCompany(employee.company);
    } catch (error) {
      this.auth.clear();
      throw error;
    }
  }

  public async register({ email, password, employee, company }: Registration): Promise<void> {
    const session = await this.auth.authenticate('signUp', email, password);
    const isNew = typeof company !== 'string';
    const companyId = isNew ? crypto.randomUUID() : company;
    try {
      await this.database.update({
        ...(isNew && this.companies.changes(companyId, company)),
        [`companies/${companyId}/employees/${session.uid}`]: true,
        [`employees/${session.uid}`]: this.toEmployee(employee, session.email, companyId),
      });
    } catch (error) {
      // Be profilio paskyra būtų nenaudojama, o el. paštas liktų užimtas.
      await this.auth.deleteAccount().catch(() => undefined);
      this.auth.clear();
      throw error;
    }
    this.auth.setCompany(companyId);
  }

  public async get(): Promise<Account> {
    const [employee, company] = await Promise.all([
      this.database.get<Employee>('employees', this.auth.session()?.uid ?? ''),
      this.companies.get(this.auth.companyId()),
    ]);
    if (!employee || !company) throw new AppError(consts.PROFILE_NOT_FOUND);
    return { employee, company };
  }

  /** Grąžina false, jei el. pašto pakeitimą dar reikia patvirtinti laiške. */
  public async update(
    email: string,
    employee: EmployeeFormModel,
    company: CompanyFormModel,
    previousCompanyName: string,
  ): Promise<boolean> {
    const emailSaved =
      email.toLowerCase() === this.auth.session()?.email.toLowerCase() ||
      (await this.auth.changeEmail(email));
    const session = this.auth.session();
    if (!session) throw new AppError(consts.PERMISSION_ERROR);
    await this.database.update({
      ...this.companies.changes(session.companyId, company, previousCompanyName),
      [`employees/${session.uid}`]: this.toEmployee(employee, session.email, session.companyId),
    });
    return emailSaved;
  }

  /** Ištrina prisijungimo paskyrą, darbuotojo profilį ir jo nuorodą įmonėje. */
  public async delete(): Promise<void> {
    const session = this.auth.session();
    if (!session) throw new AppError(consts.PERMISSION_ERROR);
    // Pirma paskyra: jei Firebase atsisako ją trinti (pvz. per senas prisijungimas),
    // profilis lieka nepaliestas. Duombazė išduotą žetoną priima ir ištrynus paskyrą.
    await this.auth.deleteAccount();
    try {
      await this.database.update({
        [`employees/${session.uid}`]: null,
        [`companies/${session.companyId}/employees/${session.uid}`]: null,
      });
    } catch {
      throw new AppError(consts.PROFILE_DELETE_ERROR);
    } finally {
      this.auth.clear();
    }
  }

  private toEmployee(form: EmployeeFormModel, email: string, company: string): Employee {
    return {
      email,
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      ...(form.phone && { phone: form.phone }),
      company,
    };
  }
}
