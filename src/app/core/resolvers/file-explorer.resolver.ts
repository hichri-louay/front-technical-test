import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { Item } from '@models/item.model';
import { FileManagerService } from '@services/file-manager.service';
import { Observable } from 'rxjs';

export const fileExplorerResolver: ResolveFn<Observable<Item[]>> = (
	route: ActivatedRouteSnapshot
): Observable<Item[]> => {
	const parentId = route.paramMap.get('parentId');
	return inject(FileManagerService).fetchDirectoryContents(parentId);
};
