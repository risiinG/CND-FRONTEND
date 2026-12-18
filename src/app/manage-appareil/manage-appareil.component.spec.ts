import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageAppareilComponent } from './manage-appareil.component';

describe('ManageAppareilComponent', () => {
  let component: ManageAppareilComponent;
  let fixture: ComponentFixture<ManageAppareilComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ManageAppareilComponent]
    });
    fixture = TestBed.createComponent(ManageAppareilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
