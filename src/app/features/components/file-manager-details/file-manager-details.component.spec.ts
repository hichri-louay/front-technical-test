import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileManagerDetailsComponent } from './file-manager-details.component';

describe('FileManagerDetailsComponent', () => {
  let component: FileManagerDetailsComponent;
  let fixture: ComponentFixture<FileManagerDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FileManagerDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FileManagerDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
