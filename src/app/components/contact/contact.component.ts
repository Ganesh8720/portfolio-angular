import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
import { ContactRequest } from '../../models/contact.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  private contactService = inject(ContactService);

  // Form Data
  formData: ContactRequest = { name: '', email: '', message: '' };
  userEnteredOtp: string = '';

  // Status Signals
  isLoading = signal(false);
  isOtpLoading = signal(false);
  otpSent = signal(false);
  isEmailVerified = signal(false);
  status = signal<'idle' | 'success' | 'error'>('idle');
  statusMessage = signal('');

  contactInfo = [
    { icon: 'fas fa-phone', label: 'Phone', value: '+91 9381369610', href: 'tel:+919381369610' },
    { icon: 'fas fa-envelope', label: 'Email', value: 'ganeshkumark813@gmail.com', href: 'mailto:ganeshkumark813@gmail.com' },
    { icon: 'fas fa-map-marker-alt', label: 'Location', value: 'chennai, India', href: '#' }
  ];

  socialLinks = [
    { icon: 'fab fa-github', url: 'https://github.com/Ganesh8720', label: 'GitHub' },
    { icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/kondigatti-ganesh-kumar/', label: 'LinkedIn' },
    { icon: 'fas fa-code', url: 'https://leetcode.com/u/Kondigatti_Ganesh_Kumar/', label: 'Leetcode' },
    { icon: 'fab fa-instagram', url: 'https://www.instagram.com/_ganeshk__/', label: 'Instagram' }
  ];

  // Step 1: Request OTP from Backend
  sendOtpRequest(): void {
    if (!this.formData.email) return;

    this.isOtpLoading.set(true);
    this.contactService.requestOtp(this.formData.email).subscribe({
      next: () => {
        this.isOtpLoading.set(false);
        this.otpSent.set(true);
        this.status.set('success');
        this.statusMessage.set('OTP sent! Please check your email inbox.');
      },
      error: () => {
        this.isOtpLoading.set(false);
        this.status.set('error');
        this.statusMessage.set('Failed to send OTP. Please try again.');
      }
    });
  }

  // Step 2: Verify the OTP entered by user
  verifyOtp(): void {
    if (this.userEnteredOtp.length !== 4) return;

    this.contactService.verifyOtp(this.formData.email, this.userEnteredOtp).subscribe({
      next: (res: any) => {
        this.isEmailVerified.set(true);
        this.status.set('success');
        this.statusMessage.set('Email verified successfully!');
      },
      error: () => {
        this.status.set('error');
        this.statusMessage.set('Invalid OTP. Please check and try again.');
      }
    });
  }

  // Step 3: Final Form Submission
  onSubmit(form: NgForm): void {
    if (form.invalid || !this.isEmailVerified()) return;

    this.isLoading.set(true);
    this.status.set('idle');

    this.contactService.sendMessage(this.formData).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.status.set('success');
        this.statusMessage.set('Message sent! I\'ll get back to you soon.');
        form.resetForm();
        this.resetVerificationState();
        setTimeout(() => this.status.set('idle'), 5000);
      },
      error: () => {
        this.isLoading.set(false);
        this.status.set('error');
        this.statusMessage.set('Something went wrong. Please try again later.');
      }
    });
  }

  private resetVerificationState() {
    this.formData = { name: '', email: '', message: '' };
    this.isEmailVerified.set(false);
    this.otpSent.set(false);
    this.userEnteredOtp = '';
  }
}