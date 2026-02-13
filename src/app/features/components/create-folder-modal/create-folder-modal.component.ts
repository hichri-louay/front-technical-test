import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Item } from '@models/item.model';
import { FileManagerService } from '@services/file-manager.service';
import { NotificationService } from '@services/notification.service';
import { routeParams } from 'src/app/core/utils/route.function';

@Component({
	selector: 'ic-create-folder-modal',
	imports: [MatIconModule, FormsModule],
	templateUrl: './create-folder-modal.component.html',
	styleUrl: './create-folder-modal.component.scss',
})
export class CreateFolderModalComponent {
	private _fileManagerService = inject(FileManagerService);
	private _notificationService = inject(NotificationService);

	@ViewChild('createNewFolderModal')
	createNewFolderModal!: ElementRef<HTMLDialogElement>;

	private _parentId = routeParams('parentId');

	public folderName: string = '';

	public open(): void {
		this.folderName = '';
		this.createNewFolderModal.nativeElement.showModal();
	}

	public close(): void {
		this.createNewFolderModal.nativeElement.close();
	}

	public createFolder(): void {
		this._fileManagerService
			.createNewFolder(this.folderName, this._parentId)
			.subscribe({
				next: (item: Item) => {
					this._fileManagerService.items.update(items => [...items, item]);
					this._notificationService.success(
						`Folder ${this.folderName} has been created successfully !`
					);
					this.close();
				},
				error: (err: string) => {
					this._notificationService.error(err);
					this.close();
				},
			});
	}
}
