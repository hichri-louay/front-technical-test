import { Component, inject } from '@angular/core';
import { FileManagerService } from '@services/file-manager.service';
import { routeParams } from 'src/app/core/utils/route.function';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { NotificationService } from '@services/notification.service';

@Component({
	selector: 'ic-file-upload-dropzone',
	imports: [],
	templateUrl: './file-upload-dropzone.component.html',
	styleUrl: './file-upload-dropzone.component.scss',
})
export class FileUploadDropzoneComponent {
	private _fileManagerService = inject(FileManagerService);
	private _notificationService = inject(NotificationService);

	private _parentId = routeParams('parentId');

	public selectedFiles: File[] = [];

	public onFileSelected(event: Event) {
		const input = event.target as HTMLInputElement;

		if (!input?.files?.length) {
			return;
		}

		const files = Array.from(input.files);
		this.selectedFiles = files;

		const upload$ = this._fileManagerService.uploadFiles(files, this._parentId);

		upload$.subscribe({
			next: () => {
				this._notificationService.success('Files uploaded successfully !');
			},
			error: (err: string) => {
				this._notificationService.error(err);
			},
		});
	}

	public onDrop(event: DragEvent): void {}

	public onDragOver(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
	}
}
