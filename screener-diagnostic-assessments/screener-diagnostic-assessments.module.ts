import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { CustomElementsDefineOptions, defineCustomElements } from '@savvaslearning/cel-components/dist-stencil/loader';
import { SharedModule } from '../shared/shared.module';
import { ScreenerDiagnosticAssessmentsRoutingModule } from './screener-diagnostic-assessments-routing.module';
import { ScreenerDiagnosticAssessmentsComponent } from './screener-diagnostic-assessments.component';

defineCustomElements(window, {
    transformTagName: (tagName: string) => `realize-reports-${tagName}`,
} as CustomElementsDefineOptions);

@NgModule({
    declarations: [ScreenerDiagnosticAssessmentsComponent],
    imports: [CommonModule, ScreenerDiagnosticAssessmentsRoutingModule, SharedModule],
    exports: [ScreenerDiagnosticAssessmentsComponent],
})
export class ScreenerDiagnosticAssessmentsModule {}
