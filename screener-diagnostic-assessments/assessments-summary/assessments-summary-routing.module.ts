import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ScreenerDiagnosticRoutes } from '../constants/screener-diagnostic-assessments.constants';
import { AssessmentsSummaryComponent } from './assessments-summary.component';

const routes: Routes = [
    { path: '', redirectTo: ScreenerDiagnosticRoutes.ASSESSMENTS_BY_SCHOOL, pathMatch: 'full' },
    {
        path: ScreenerDiagnosticRoutes.ASSESSMENTS_BY_SCHOOL,
        component: AssessmentsSummaryComponent,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class AssessmentsSummaryRoutingModule {}
