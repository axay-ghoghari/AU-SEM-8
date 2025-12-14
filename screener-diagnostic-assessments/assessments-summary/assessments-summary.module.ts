
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CustomElementsDefineOptions, defineCustomElements } from '@savvaslearning/cel-components/dist-stencil/loader';
import { SharedModule } from 'src/app/shared/shared.module';
import { AssessmentsSummaryRoutingModule } from './assessments-summary-routing.module';
import { AssessmentsSummaryComponent } from './assessments-summary.component';
import { FiltersCardComponent } from './components/filters-card/filters-card.component';
import { OverviewCardComponent } from './components/overview-card/overview-card.component';

defineCustomElements(window, {
    transformTagName: (tagName: string) => `realize-reports-${tagName}`,
} as CustomElementsDefineOptions);

@NgModule({
    declarations: [AssessmentsSummaryComponent, FiltersCardComponent, OverviewCardComponent],
    imports: [CommonModule, AssessmentsSummaryRoutingModule, SharedModule, TranslateModule],
    exports: [AssessmentsSummaryComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AssessmentsSummaryModule {}
