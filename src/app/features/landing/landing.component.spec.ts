import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LandingComponent } from './landing.component';
import { By } from '@angular/platform-browser';

describe('LandingComponent', () => {
  let component: LandingComponent;
  let fixture: ComponentFixture<LandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the header with logo and Launch App button', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Focus App');
    
    const launchBtn = compiled.querySelector('button.cta-launch'); 
    // Using a class selector 'cta-launch' which I expect to implement, 
    // or searching by text if I want to be less coupled to classes, 
    // but standard TestBed is verbose for text search.
    // Let's try to find button by text content helper.
    const buttons = Array.from(compiled.querySelectorAll('button'));
    const launchButton = buttons.find(b => b.textContent?.includes('Launch App'));
    expect(launchButton).toBeTruthy();
  });

  it('should display the hero section with headline and CTA', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Find Your Flow. Unleash Your Productivity.');
    
    const buttons = Array.from(compiled.querySelectorAll('button'));
    const getStartedButton = buttons.find(b => b.textContent?.includes('Get Started for Free'));
    expect(getStartedButton).toBeTruthy();
  });

  it('should display the features section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Proven Focus Timers');
    expect(compiled.textContent).toContain('Calming Ambient Sounds');
  });

  it('should display the demo section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Pomodoro Timer');
    expect(compiled.textContent).toContain('25:00');
    expect(compiled.textContent).toContain('Sea');
    expect(compiled.textContent).toContain('Rain');
    expect(compiled.textContent).toContain('Cafe');
  });
});
