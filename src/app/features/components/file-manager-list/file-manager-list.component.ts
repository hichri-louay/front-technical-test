import { AsyncPipe } from '@angular/common';
import {
	Component,
	computed,
	ElementRef,
	inject,
	OnInit,
	ViewChild,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Item } from '@models/item.model';
import { map, Observable } from 'rxjs';
import { FileManagerDetailsComponent } from '../file-manager-details/file-manager-details.component';
import { ActivatedRoute } from '@angular/router';
import { CreateFolderModalComponent } from '../create-folder-modal/create-folder-modal.component';
import { FileManagerService } from '@services/file-manager.service';
import { NotificationService } from '@services/notification.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
	selector: 'ic-file-manager-list',
	imports: [
		MatIconModule,
		FileManagerDetailsComponent,
		CreateFolderModalComponent,
	],
	templateUrl: './file-manager-list.component.html',
	styleUrl: './file-manager-list.component.scss',
})
export class FileManagerListComponent implements OnInit {
	private _activatedRoute = inject(ActivatedRoute);
	private _fileManagerService = inject(FileManagerService);
	private _notificationService = inject(NotificationService);

	@ViewChild(CreateFolderModalComponent)
	createFolderModal!: CreateFolderModalComponent;

	public items = computed(() => this._fileManagerService.items());

	public draggedItem: Item | null = null;

	ngOnInit(): void {
		this._setItems();
	}

	private _setItems(): void {
		this._activatedRoute.data
			.pipe(map(data => data['fileExplorer']))
			.subscribe(items => this._fileManagerService.items.set(items));
	}

	public openCreateNewFolderModal(): void {
		this.createFolderModal.open();
	}

	public onDragStart(event: DragEvent, item: Item): void {
		this.draggedItem = item;
		event.dataTransfer?.setData('text/plain', item.id);
	}

	public onDragOver(event: DragEvent): void {
		event.preventDefault();
	}

	public onDrop(event: DragEvent, targetItem: Item): void {
		event.preventDefault();
		if (!targetItem.folder) return;
		if (!this.draggedItem) return;
		this._moveItemProcess(this.draggedItem.id, targetItem.id);
		this.draggedItem = null;
	}

	private _moveItemProcess(itemId: string, targetItemId: string): void {
		this._fileManagerService.moveItem(itemId, targetItemId).subscribe({
			next: (updatedItem: Item) => {
				const itemType = updatedItem?.folder ? 'Folder' : 'File';
				const itemName = updatedItem?.name || 'Item';
				this._fileManagerService.items.update(items =>
					items.filter(item => item.id !== updatedItem.id)
				);
				this._notificationService.success(
					`${itemType} ${itemName} has been moved successfully !`
				);
			},
			error: (err: string) => this._notificationService.error(err),
		});
	}
}
