import { afterNextRender, Component, inject, Injector, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { consts } from '../../../consts';
import { FieldError } from '../../shared/field-error';

/** Vienos krypties stotelių sąrašas su pridėjimo ir trynimo mygtukais. */
@Component({
  imports: [FormField, FieldError],
  selector: 'app-stop-list',
  templateUrl: './stop-list.html',
})
export class StopList {
  private readonly injector = inject(Injector);

  public readonly stops = input.required<FieldTree<string[]>>();
  public readonly label = input.required<string>();
  public readonly listId = input.required<string>();

  protected readonly minStops = consts.MIN_STOPS;

  protected add() {
    this.stops()().value.update((stops) => [...stops, '']);
    this.focus(this.stops().length - 1);
  }

  protected remove(index: number) {
    this.stops()().value.update((stops) => stops.filter((_, i) => i !== index));
    this.focus(Math.min(index, this.stops().length - 1));
  }

  private focus(index: number) {
    afterNextRender(() => this.stops()[index]?.().focusBoundControl(), { injector: this.injector });
  }
}
