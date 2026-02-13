import { Component, ElementRef, ViewChild } from '@angular/core';
import { FileManagerListComponent } from '../components/file-manager-list/file-manager-list.component';
import { FileUploadDropzoneComponent } from '../components/file-upload-dropzone/file-upload-dropzone.component';
import { CreateFolderModalComponent } from '../components/create-folder-modal/create-folder-modal.component';

@Component({
	selector: 'ic-file-explorer',
	imports: [FileManagerListComponent, FileUploadDropzoneComponent],
	templateUrl: './file-explorer.component.html',
	styleUrl: './file-explorer.component.scss',
})
export default class FileExplorerComponent {}
