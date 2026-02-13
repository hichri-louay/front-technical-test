import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Item } from '@models/item.model';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class FileManagerService {
	private _httpClient = inject(HttpClient);

	public items = signal<Item[]>([]);

	private _baseURL = 'http://localhost:3001/api';

	public fetchDirectoryContents(parentId: string | null): Observable<Item[]> {
		return this._httpClient
			.get<{
				items: Item[];
			}>(`${this._baseURL}/items?parentId=${parentId}`, { observe: 'body' })
			.pipe(map(res => res.items));
	}

	public createNewFolder(name: string, parentId?: string): Observable<Item> {
		const body = {
			name,
			folder: true,
			...(parentId && { parentId }),
		};
		return this._httpClient
			.post<{ item: Item }>(`${this._baseURL}/items`, body, {
				observe: 'body',
			})
			.pipe(
				map(res => res.item),
				catchError((err: HttpErrorResponse) => {
					const errorMessage =
						err?.error?.errors[0]?.message ||
						'Something went wrong. Please try again later !';
					return throwError(() => errorMessage);
				})
			);
	}

	public uploadFiles(files: File[], parentId?: string): Observable<Item[]> {
		const formatData = new FormData();

		files.forEach(file => formatData.append('files', file));

		if (parentId) formatData.append('parentId', parentId);

		return this._httpClient
			.post<{ items: Item[] }>(`${this._baseURL}/items`, formatData, {
				observe: 'body',
			})
			.pipe(
				map(res => res.items),
				catchError((err: HttpErrorResponse) => {
					const errorMessage =
						err?.error?.errors[0]?.message ||
						'Something went wrong. Please try again later !';
					return throwError(() => errorMessage);
				})
			);
	}

	public downloadFiles(itemId: string): Observable<Blob> {
		return this._httpClient.get(`${this._baseURL}/items/${itemId}`, {
			responseType: 'blob',
		});
	}

	public deleteItem(itemId: string): Observable<void> {
		return this._httpClient
			.delete<void>(`${this._baseURL}/items/${itemId}`)
			.pipe(
				catchError((err: HttpErrorResponse) => {
					const errorMessage =
						err?.error?.desc ||
						'Something went wrong. Please try again later !';
					return throwError(() => errorMessage);
				})
			);
	}

	public renameItem(name: string, itemId: string): Observable<Item> {
		return this._httpClient.patch<Item>(`${this._baseURL}/items/${itemId}`, {
			name,
		});
	}

	public moveItem(itemId: string, newParentId: string): Observable<Item> {
		return this._httpClient
			.patch<Item>(`${this._baseURL}/items/${itemId}`, {
				parentId: newParentId,
			})
			.pipe(
				catchError((err: HttpErrorResponse) => {
					const errorMessage =
						err?.error?.desc ||
						'Something went wrong. Please try again later !';
					return throwError(() => errorMessage);
				})
			);
	}
}
