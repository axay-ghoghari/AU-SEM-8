import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AssessmentsSummaryComponent } from './assessments-summary.component';

describe('AssessmentsSummaryComponent', () => {
    let component: AssessmentsSummaryComponent;
    let fixture: ComponentFixture<AssessmentsSummaryComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AssessmentsSummaryComponent],
        }).compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(AssessmentsSummaryComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
