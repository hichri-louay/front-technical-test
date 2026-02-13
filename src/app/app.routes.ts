import { Routes } from '@angular/router';
import { fileExplorerResolver } from '@resolvers/file-explorer.resolver';

export const routes: Routes = [
	{
		path: '',
		resolve: {
			fileExplorer: fileExplorerResolver,
		},
		loadComponent: () =>
			import('./features/file-explorer/file-explorer.component'),
	},
	{
		path: ':parentId',
		resolve: {
			fileExplorer: fileExplorerResolver,
		},
		loadComponent: () =>
			import('./features/file-explorer/file-explorer.component'),
	},
];
