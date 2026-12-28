import { Component, computed, inject, input, linkedSignal, resource, signal } from '@angular/core';
import { form, FormRoot, TreeValidationResult } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { consts } from '../../../consts';
import { BusRoute, BusRouteFormModel, emptyRoute } from '../../../models/bus-route';
import { AuthService } from '../../../services/auth-service';
import { RouteService } from '../../../services/route-service';
import { AppError, errorMessage } from '../../../utils/errors';
import { focusFirstError, routeSchema } from '../../../utils/validation';
import { Spinner } from '../../shared/spinner';
import { TextField } from '../../shared/text-field';
import { StopList } from './stop-list';

/** Naujo maršruto forma arba, jei adrese yra id, esamo maršruto redagavimas. */
@Component({
  imports: [FormRoot, TextField, StopList, Spinner],
  selector: 'app-route-form',
  templateUrl: './route-form.html',
})
export class RouteForm {
  public readonly id = input<string>();

  private readonly routeService = inject(RouteService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly existing = resource({
    params: () => this.id(),
    loader: ({ params: id }) => this.load(id),
  });
  private readonly existingRoute = computed(() =>
    this.existing.hasValue() ? this.existing.value() : undefined,
  );
  private readonly model = linkedSignal<BusRouteFormModel>(() => {
    const route = this.existingRoute();
    if (!route) return emptyRoute();
    return { route_number: route.route_number, fwd: route.fwd, back: route.back };
  });

  protected readonly form = form(this.model, routeSchema, {
    submission: { action: () => this.save(), onInvalid: (field) => focusFirstError(field) },
  });

  protected readonly ready = computed(() => !this.id() || !!this.existingRoute());
  protected readonly loadError = computed(() => {
    const error = this.existing.error();
    return error ? errorMessage(error) : '';
  });
  protected readonly error = signal('');

  private async load(id: string): Promise<BusRoute> {
    const route = await this.routeService.get(id);
    if (!route) throw new AppError(consts.ROUTE_NOT_FOUND);
    if (route.company !== this.auth.companyId()) throw new AppError(consts.ROUTE_FORBIDDEN);
    return route;
  }

  private async save(): Promise<TreeValidationResult> {
    this.error.set('');
    const route = this.model();
    try {
      if (await this.routeService.isNumberTaken(route.route_number, this.id())) {
        return {
          fieldTree: this.form.route_number,
          kind: 'taken',
          message: consts.ROUTE_NUMBER_TAKEN,
        };
      }
      await this.routeService.save(route, this.auth.companyId(), this.existingRoute());
      await this.router.navigate(['/']);
    } catch (error) {
      this.error.set(errorMessage(error));
    }
    return undefined;
  }
}
