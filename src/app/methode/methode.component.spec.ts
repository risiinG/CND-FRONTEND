import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MethodeComponent } from './methode.component';

describe('MethodeComponent', () => {
  let component: MethodeComponent;
  let fixture: ComponentFixture<MethodeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MethodeComponent]
    });
    fixture = TestBed.createComponent(MethodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
