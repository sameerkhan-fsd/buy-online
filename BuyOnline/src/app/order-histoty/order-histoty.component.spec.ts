import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderHistotyComponent } from './order-histoty.component';

describe('OrderHistotyComponent', () => {
  let component: OrderHistotyComponent;
  let fixture: ComponentFixture<OrderHistotyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderHistotyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderHistotyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
