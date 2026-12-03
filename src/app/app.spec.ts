import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Color Picker App');
  });

  it('should show the HEX code of the selected color', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.onColorChange('#ff5733');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.hex-code')?.textContent).toContain('#ff5733');
  });

  it('copies the HEX code and shows a message', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });

    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.onColorChange('#00ff00');
    await fixture.componentInstance.copyColor();
    await fixture.whenStable();

    expect(writeText).toHaveBeenCalledWith('#00ff00');
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.copy-message')?.textContent).toContain('Copied #00ff00');
  });

  it('shows an error message when the copy fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const app = TestBed.createComponent(App).componentInstance;
    await app.copyColor();

    expect(app.copyMessage()).toContain('Could not copy');
  });
});
