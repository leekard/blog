import { Component, computed, input } from '@angular/core';
import { ButtonSeverity, ButtonShape } from '../models/button.type';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  shape = input<ButtonShape>('square');
  severity = input<ButtonSeverity>('primary');
  disabled = input<boolean>(false);

  protected classList = computed(() =>
    [
      'btn',
      `btn--${this.shape()}`,
      `btn--${this.severity()}`,
      this.disabled() && 'btn--disabled',
    ].join(' '),
  );
}
