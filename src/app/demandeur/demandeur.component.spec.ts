import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandeurComponent } from './demandeur.component';

describe('DemandeurComponent', () => {
  let component: DemandeurComponent;
  let fixture: ComponentFixture<DemandeurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DemandeurComponent]
    });
    fixture = TestBed.createComponent(DemandeurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
