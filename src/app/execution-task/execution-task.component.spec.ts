import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExecutionTaskComponent } from './execution-task.component';

describe('ExetionTaskComponent', () => {
  let component: ExecutionTaskComponent;
  let fixture: ComponentFixture<ExecutionTaskComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExecutionTaskComponent]
    });
    fixture = TestBed.createComponent(ExecutionTaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
