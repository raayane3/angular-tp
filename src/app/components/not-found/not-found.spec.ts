import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { NotFound } from './not-found';
import { routes } from '../../app.routes';

describe('NotFound', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFound],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should show the bad URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/this-does-not-exist', NotFound);
    expect(harness.routeNativeElement?.textContent).toContain('/this-does-not-exist');
  });

  it('should go back to /products when the button is clicked', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/oops', NotFound);
    harness.routeNativeElement?.querySelector('button')?.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/products');
  });
});
