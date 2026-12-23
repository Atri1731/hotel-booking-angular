
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact implements AfterViewInit, OnDestroy {

  private elementRef = inject(ElementRef<HTMLElement>);
  private fb = inject(FormBuilder);
  private observer?: IntersectionObserver;

  opened = false;

  form = this.fb.nonNullable.group({
    name: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(/.*\S.*/)
      ]
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.maxLength(100)
      ]
    ],

    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=(?:\D*\d){7,15}\D*$)\+?[0-9\s().-]+$/)
      ]
    ],

    message: [
      '',
      [
        Validators.maxLength(500)
      ]
    ]
  });

  invalid(field: 'name' | 'email' | 'phone' | 'message'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  get nameError(): string {
    const control = this.form.controls.name;

    if (control.hasError('required') || control.hasError('pattern')) {
      return 'Please enter your full name.';
    }

    if (control.hasError('minlength')) {
      return 'Name must contain at least 2 characters.';
    }

    if (control.hasError('maxlength')) {
      return 'Name cannot exceed 50 characters.';
    }

    return '';
  }

  get emailError(): string {
    const control = this.form.controls.email;

    if (control.hasError('required')) {
      return 'Email address is required.';
    }

    if (control.hasError('email')) {
      return 'Please enter a valid email address.';
    }

    if (control.hasError('maxlength')) {
      return 'Email cannot exceed 100 characters.';
    }

    return '';
  }

  get phoneError(): string {
    const control = this.form.controls.phone;

    if (control.hasError('required')) {
      return 'Contact number is required.';
    }

    if (control.hasError('pattern')) {
      return 'Enter a valid number with 7–15 digits.';
    }

    return '';
  }

  get messageError(): string {
    return 'Message cannot exceed 500 characters.';
  }

  send(): void {
    this.opened = false;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, email, phone, message } = this.form.getRawValue();

    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n\n` +
      `Message: ${message || 'No additional message'}`;

    const mailto =
      'mailto:bestvaluepdx@gmail.com' +
      '?subject=' + encodeURIComponent('Website enquiry from ' + name) +
      '&body=' + encodeURIComponent(body);

    window.location.href = mailto;

    this.opened = true;
  }

  ngAfterViewInit(): void {

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {

          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }

        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );
const elements: NodeListOf<HTMLElement> =
  this.elementRef.nativeElement.querySelectorAll('.reveal');

elements.forEach((element: HTMLElement) => {
  element.classList.add('waiting');
  this.observer?.observe(element);
});
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
