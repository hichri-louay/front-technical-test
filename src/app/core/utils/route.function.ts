import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

export function routeParams(paramName: string) {
	return inject(ActivatedRoute).snapshot.params[paramName];
}
