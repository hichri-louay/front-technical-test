import { AsyncPipe } from '@angular/common';
import {
	Component,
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

@Component({
	selector: 'ic-file-manager-list',
	imports: [
		MatIconModule,
		AsyncPipe,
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

	public items$!: Observable<Item[]>;

	public draggedItem: Item | null = null;

	ngOnInit(): void {
		this._setItems();
	}

	private _setItems(): void {
		this.items$ = this._activatedRoute.data.pipe(
			map(data => data['fileExplorer'])
		);
	}

	public openCreateNewFolderModal(): void {
		this.createFolderModal.open();
	}

	public onDragStart(event: DragEvent, item: Item) {
		this.draggedItem = item;
		event.dataTransfer?.setData('text/plain', item.id);
	}

	public onDragOver(event: DragEvent) {
		event.preventDefault();
	}

	public onDrop(event: DragEvent, targetItem: Item) {
		event.preventDefault();
		if (!targetItem.folder) return;
		if (!this.draggedItem) return;
		this._moveItemProcess(this.draggedItem.id, targetItem.id);
		this.draggedItem = null;
	}

	private _moveItemProcess(itemId: string, targetItemId: string) {
		this._fileManagerService.moveItem(itemId, targetItemId).subscribe({
			next: (item: Item) => {
				const itemType = item?.folder ? 'Folder' : 'File';
				const itemName = item?.name || 'Item';
				this._notificationService.success(
					`${itemType} ${itemName} has been moved successfully !`
				);
			},
			error: (err: string) => this._notificationService.error(err),
		});
	}
}
