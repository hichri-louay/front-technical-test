import { Component, inject, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Item } from '@models/item.model';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { FileManagerService } from '@services/file-manager.service';
import { NotificationService } from '@services/notification.service';
import { Router } from '@angular/router';

@Component({
	selector: 'ic-file-manager-details',
	imports: [MatIconModule, FormsModule, NgClass],
	templateUrl: './file-manager-details.component.html',
	styleUrl: './file-manager-details.component.scss',
})
export class FileManagerDetailsComponent {
	private _fileManagerService = inject(FileManagerService);
	private _notificationService = inject(NotificationService);
	private _router = inject(Router);

	@Input({ required: true }) item!: Item;

	public draggedItem: Item | null = null;
	public renamingItemId: string | null = null;
	public newItemName: string = '';

	get isRenaming(): boolean {
		return this.renamingItemId === this.item.id;
	}

	get icon(): string {
		return this.item.folder ? 'folder' : 'description';
	}

	get iconClass(): string {
		return this.item.folder ? 'folder-icon' : 'document-icon';
	}

	get actions() {
		const baseActions = [
			{
				type: 'rename',
				icon: 'edit',
				class: 'rename-btn',
				ariaLabel: 'Rename',
				handler: () => this.startRename(),
			},
			{
				type: 'delete',
				icon: 'delete',
				class: 'delete-btn',
				ariaLabel: 'Delete',
				handler: () => this.deleteItem(),
			},
		];

		if (this.item.folder) {
			return [
				{
					type: 'open',
					icon: 'folder_open',
					class: 'open-btn',
					ariaLabel: 'Open folder',
					handler: () => this.navigate(),
				},
				...baseActions,
			];
		}

		return [
			{
				type: 'download',
				icon: 'download',
				class: 'download-btn',
				ariaLabel: 'Download file',
				handler: () => this.download(),
			},
			...baseActions,
		];
	}

	public download(): void {
		this._fileManagerService.downloadFiles(this.item.id).subscribe({
			next: blob => {
				const url = window.URL.createObjectURL(blob);
				const a = document.createElement('a');
				a.href = url;
				a.download = this.item.name || 'file';
				a.click();
				window.URL.revokeObjectURL(url);
			},
			error: () =>
				this._notificationService.error(
					'Something went wrong. Please try again later !'
				),
		});
	}

	public navigate(): void {
		this._router.navigateByUrl(`/${this.item.id}`);
	}

	public startRename(): void {
		this.renamingItemId = this.item.id;
		this.newItemName = this.item.name;
	}

	public cancelRename(): void {
		this.renamingItemId = null;
		this.newItemName = '';
	}

	public confirmRename(): void {
		if (this.newItemName === '' || this.newItemName === this.item.name) return;
		const itemType = this.item.folder ? 'Folder' : 'File';
		this._fileManagerService
			.renameItem(this.newItemName, this.item.id)
			.subscribe({
				next: (updatedItem: Item) => {
					this._fileManagerService.items.update(items =>
						items.map(item => (item.id === updatedItem.id ? updatedItem : item))
					);
					this.cancelRename();
					this._notificationService.success(
						`${itemType} ${this.item.name} has been renamed to "${this.newItemName}" successfully !`
					);
				},

				error: () => {
					this.cancelRename();
					this._notificationService.error(
						'Something went wrong. Please try again later !'
					);
				},
			});
	}

	public deleteItem(): void {
		const itemType = this.item.folder ? 'Folder' : 'File';
		this._fileManagerService.deleteItem(this.item.id).subscribe({
			next: () => {
				this._fileManagerService.items.update(items =>
					items.filter(item => item.id !== this.item.id)
				);
				this._notificationService.success(
					`${itemType} ${this.item.name} has been deleted successfully.`
				);
			},

			error: (err: string) => this._notificationService.error(err),
		});
	}
}
