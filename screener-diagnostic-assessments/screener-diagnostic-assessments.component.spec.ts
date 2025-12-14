import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestingModule } from '../testing/testing.module';
import { ScreenerDiagnosticAssessmentsComponent } from './screener-diagnostic-assessments.component';

describe('ScreenerDiagnosticAssessmentsComponent', () => {
    let component: ScreenerDiagnosticAssessmentsComponent;
    let fixture: ComponentFixture<ScreenerDiagnosticAssessmentsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ScreenerDiagnosticAssessmentsComponent],
            imports: [TestingModule],
        }).compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(ScreenerDiagnosticAssessmentsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
