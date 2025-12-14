import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestingModule } from '../../../../testing/testing.module';
import { OverviewCardComponent } from './overview-card.component';

describe('MsdaOverviewComponent', () => {
    let component: OverviewCardComponent;
    let fixture: ComponentFixture<OverviewCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [OverviewCardComponent],
            imports: [TestingModule],
        }).compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(OverviewCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
