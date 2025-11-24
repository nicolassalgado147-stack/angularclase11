import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nico1 } from './nico1';

describe('Nico1', () => {
  let component: Nico1;
  let fixture: ComponentFixture<Nico1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nico1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nico1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
