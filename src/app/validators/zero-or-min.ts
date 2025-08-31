import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function zeroOrMinValidator(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (value === null || value === 0 || value >= min) {
      return null; // valid
    }
    return { zeroOrMin: { requiredMin: min, actual: value } }; // invalid
  };
}