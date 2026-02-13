import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class NotificationService {
	private _snackBar = inject(MatSnackBar);

	success(message: string): void {
		this._snackBar.open(message, 'Close', {
			duration: 3000,
			panelClass: ['snackbar-success'],
		});
	}

	error(message: string): void {
		this._snackBar.open(
			message || 'Something went wrong. Please try again later !',
			'Close',
			{
				duration: 4000,
				panelClass: ['snackbar-error'],
			}
		);
	}
}
