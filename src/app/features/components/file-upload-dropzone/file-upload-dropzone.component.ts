import { Component, inject } from '@angular/core';
import { FileManagerService } from '@services/file-manager.service';
import { routeParams } from 'src/app/core/utils/route.function';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { NotificationService } from '@services/notification.service';
import { Item } from '@models/item.model';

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

	public onFileSelected(event: Event): void {
		const input = event.target as HTMLInputElement;

		if (!input?.files?.length) {
			return;
		}

		const files = Array.from(input.files);

		this._uploadFilesProcess(files);
	}

	public onDrop(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();

		if (!event.dataTransfer?.files?.length) return;

		const files: FileList = event.dataTransfer.files;
		const fileArray = Array.from(files);

		this._uploadFilesProcess(fileArray);
	}

	public onDragOver(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
	}

	private _uploadFilesProcess(files: File[]): void {
		this._fileManagerService.uploadFiles(files, this._parentId).subscribe({
			next: (newItems: Item[]) => {
				this._fileManagerService.items.update(items => [...items, ...newItems]);
				this._notificationService.success('Files uploaded successfully !');
			},
			error: (err: string) => {
				this._notificationService.error(err);
			},
		});
	}
}
