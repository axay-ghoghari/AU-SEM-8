import { Component, OnInit } from '@angular/core';
import { CelCheckboxItemInterface } from '@savvaslearning/cel-components/dist-stencil/interfaces/components/cel-checkbox-item/cel-checkbox-item-interface';
import { CelSingleSelectInterface } from '@savvaslearning/cel-components/dist-stencil/interfaces/components/cel-single-select/cel-single-select-interface';
import { Alignment, Colors, IconDetails } from 'src/app/shared/constants/common';
import {
    classesDropdownList,
    programDropdownList,
    programFamilies,
    schoolsDropdownList,
    schoolYear,
    teachersDropdownList,
} from './filters-card.data';

@Component({
    selector: 'app-filters-card',
    templateUrl: './filters-card.component.html',
    styleUrls: ['./filters-card.component.scss'],
})
export class FiltersCardComponent implements OnInit {
    accordionToggleState = IconDetails.NAME_CARET_RIGHT;
    isFiltersAccordionExpanded = true;
    schoolYearList!: CelSingleSelectInterface[];
    programFamilyList!: CelSingleSelectInterface[];
    programsList: CelCheckboxItemInterface[] = [];
    schoolsList!: CelCheckboxItemInterface[];
    teachersList!: CelCheckboxItemInterface[];
    classesList!: CelCheckboxItemInterface[];
    selectedSchoolYearLabel!: string;
    selectedSchoolYear!: string;
    selectedProgramFamily!: string;
    selectedProgramFamilyLabel!: string;
    selectedPrograms!: string[];
    selectedSchools!: string[];
    selectedTeachers!: string[];
    selectedClasses!: string[];

    ngOnInit() {
        this.updateSelectSchoolYear();
    }

    handleRunReports() {
        // TODO: Send request to bff with all selected fiters
    }

    onAccordionToggle() {
        this.isFiltersAccordionExpanded = !this.isFiltersAccordionExpanded;
        this.accordionToggleState = this.isFiltersAccordionExpanded
            ? IconDetails.NAME_CARET_DOWN
            : IconDetails.NAME_CARET_RIGHT;
    }

    updateSelectSchoolYear() {
        // TODO: get schoolYear data from STORE and assign in to this.schoolYearList
        this.schoolYearList = schoolYear.map((data: any) => ({
            label: data,
            identifier: data,
        }));

        this.selectSchoolYearLabelAndIdentifier(this.schoolYearList[0].label, this.schoolYearList[0].identifier);
    }

    onSelectSchoolYear(event: Event): void {
        const { detail } = event as CustomEvent;
        this.selectSchoolYearLabelAndIdentifier(detail.label, detail.identifier);
    }

    selectSchoolYearLabelAndIdentifier(label: string, identifier: string) {
        this.selectedSchoolYearLabel = label;
        this.selectedSchoolYear = identifier;
        //TODO: send request to service to get corresponding programFamily data for selectedSchoolYear from bff.
        this.updateSelectProgramFamily();
    }

    updateSelectProgramFamily(): void {
        //TODO: get programFamily data from STORE and assign that to this.programFamilyList.
        // const this.programFamilyList = programFamilies && remove the below 2 statements
        const families = programFamilies.find((obj) => obj.schoolYear === this.selectedSchoolYear)?.programFamily;
        if (families && families.length) {
            this.programFamilyList = families.map((data: any) => ({
                label: data,
                identifier: data,
            }));

            this.selectProgramFamilyLabelAndIdentifier(
                this.programFamilyList[0].label,
                this.programFamilyList[0].identifier,
            );

            // TODO: send request to service to get corresponding DropdownFilter data for selectedProgramFamily from bff.
            this.updateProgramsDropdownList();
        } else {
            this.programFamilyList = [{ label: ' ', identifier: ' ' }];
            this.selectProgramFamilyLabelAndIdentifier(' ', ' ');
        }
    }

    onSelectProgramFamily(event: Event) {
        const { detail } = event as CustomEvent;
        this.selectProgramFamilyLabelAndIdentifier(detail.label, detail.identifier);
        
            // TODO: send request to service to get corresponding DropdownFilter data for selectedProgramFamily from bff.
            this.updateProgramsDropdownList();        
    }

    selectProgramFamilyLabelAndIdentifier(label: string, identifier: string) {
        this.selectedProgramFamilyLabel = label;
        this.selectedProgramFamily = identifier;
    }

    updateProgramsDropdownList(): void {
        //TODO: get data for programsDropdownList from STORE or maybe store that in variable at component level.
        this.selectedPrograms = [];
        this.programsList = programDropdownList;
        programDropdownList.forEach((data) => {
            this.selectedPrograms.push(data.identifier);
        });
        //TODO: send this.selectedPrograms in service in-order to get Schools Data from bff.
        this.updateSchoolsDropdownList();
    }

    onSelectProgramsDropdown(event: Event) {
        this.selectedPrograms = (event as CustomEvent).detail;
    }

    onApplyProgramsDropdown() {
        //TODO: send this.selectedPrograms to store inorder to update programDropdownList
        //TODO: send this.selectedPrograms in service in-order to get Schools Data from bff.
        this.programsList = programDropdownList;
        this.updateSchoolsDropdownList();
    }

    updateSchoolsDropdownList(): void {
        //TODO: get data for programsDropdownList from STORE or maybe store that in variable at component level.
        this.selectedSchools = [];
        this.schoolsList = schoolsDropdownList;
        schoolsDropdownList.forEach((data) => {
            this.selectedSchools.push(data.identifier);
        });
        //TODO: send this.selectedSchools in service in-order to get Teachers Data from bff.
        this.updateTeachersDropdownList();
    }

    onSelectSchoolsDropdown(event: Event) {
        this.selectedSchools = (event as CustomEvent).detail;
    }

    onApplySchoolsDropdown() {
        // TODO: send this.selectedSchools to store inorder to update schoolsDropdownList
        // TODO: send this.selectedSchools in service in-order to get Teachers Data from bff.
        this.schoolsList = schoolsDropdownList;
        this.updateTeachersDropdownList();
    }

    updateTeachersDropdownList(): void {
        //TODO: get data for TeachersDropdownList from STORE or maybe store that in variable at component level.
        this.selectedTeachers = [];
        this.teachersList = teachersDropdownList;
        teachersDropdownList.forEach((data) => {
            this.selectedTeachers.push(data.identifier);
        });
        //TODO: send this.selectedTeachers in service in-order to get Classes Data from bff.
        this.updateClassesDropdownList();
    }

    onSelectTeachersDropdown(event: Event) {
        this.selectedTeachers = (event as CustomEvent).detail;
    }

    onApplyTeachersDropdown() {
        // TODO: send this.selectedTeachers to store inorder to update teachersDropdownList
        //TODO: send this.selectedTeachers in service in-order to get Classes Data from bff.
        this.teachersList = teachersDropdownList;
        this.updateClassesDropdownList();
    }

    updateClassesDropdownList(): void {
        //TODO: get data for ClassesDropdownList from STORE or maybe store that in variable at component level.
        this.selectedClasses = [];
        this.classesList = classesDropdownList;
        classesDropdownList.forEach((data) => {
            this.selectedClasses.push(data.identifier);
        });
    }

    onSelectClassesDropdown(event: Event) {
        this.selectedClasses = (event as CustomEvent).detail;
    }

    onApplyClassesDropdown() {
        // TODO: send this.selectedClasses to store inorder to update classesDropdownList
        this.classesList = classesDropdownList;
    }

    get Alignment(): typeof Alignment {
        return Alignment;
    }

    get Colors(): typeof Colors {
        return Colors;
    }
}
