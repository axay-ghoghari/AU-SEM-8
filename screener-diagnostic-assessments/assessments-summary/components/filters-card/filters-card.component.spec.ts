import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestingModule } from '../../../../testing/testing.module';
import { FiltersCardComponent } from './filters-card.component';

describe('FiltersCardComponent', () => {
    let component: FiltersCardComponent;
    let fixture: ComponentFixture<FiltersCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [FiltersCardComponent],
            imports: [TestingModule],
        }).compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(FiltersCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    describe('ngOnInit method', () => {
        it('should should call on initialization', () => {
            const spyUpdateSelectSchoolYear = spyOn(component, 'updateSelectSchoolYear');
            component.ngOnInit();
            expect(spyUpdateSelectSchoolYear).toHaveBeenCalled();
        });
    });

    describe('onAccordionToggle method', () => {
        it('should toggle the isFiltersAccordionExpanded and update accordionToggleState', () => {
            component.isFiltersAccordionExpanded = true;
            component.onAccordionToggle();
            expect(component.isFiltersAccordionExpanded).toBe(false);
            expect(component.accordionToggleState).toBe('caret-right');
        });
    });

    describe('updateSelectSchoolYear method', () => {
        it('should call selectSchoolYearLabelAndIdentifier and updateSelectProgramFamily', () => {
            const spySelectSchoolYearLabelAndIdentifier = spyOn(component, 'selectSchoolYearLabelAndIdentifier');
            component.updateSelectSchoolYear();
            expect(spySelectSchoolYearLabelAndIdentifier).toHaveBeenCalled();
        });
    });

    describe('onSelectSchoolYear method', () => {
        it('should call selectSchoolYearLabelAndIdentifier', () => {
            const spySelectSchoolYearLabelAndIdentifier = spyOn(component, 'selectSchoolYearLabelAndIdentifier');
            const event = { detail: { label: 'Program 1', identifier: '12345' } } as unknown as Event;
            component.onSelectSchoolYear(event);
            expect(spySelectSchoolYearLabelAndIdentifier).toHaveBeenCalledWith('Program 1', '12345');
        });
    });
    describe('selectSchoolYearLabelAndIdentifier method', () => {
        it('should populate selectedSchoolYearLabel, selectedSchoolYear and call updateSelectProgramFamily', () => {
            const spyUpdateSelectProgramFamily = spyOn(component, 'updateSelectProgramFamily');
            component.selectSchoolYearLabelAndIdentifier('Program 1', '12345');
            expect(component.selectedSchoolYearLabel).toBe('Program 1');
            expect(component.selectedSchoolYear).toBe('12345');
            expect(spyUpdateSelectProgramFamily).toHaveBeenCalled();
        });
    });

    describe('updateSelectProgramFamily method', () => {
        it('should call selectProgramFamilyLabelAndIdentifier', () => {
            const spySelectProgramFamilyLabelAndIdentifier = spyOn(component, 'selectProgramFamilyLabelAndIdentifier');
            const spyUpdateProgramsDropdownList = spyOn(component, 'updateProgramsDropdownList');

            component.isFiltersAccordionExpanded = true;
            component.updateSelectProgramFamily();
            expect(spySelectProgramFamilyLabelAndIdentifier).toHaveBeenCalled();
            expect(spyUpdateProgramsDropdownList).toHaveBeenCalled();
        });
    });

    describe('onSelectProgramFamily method', () => {
        it('should call selectProgramFamilyLabelAndIdentifier and updateProgramsDropdownList', () => {
            const spySelectProgramFamilyLabelAndIdentifier = spyOn(component, 'selectProgramFamilyLabelAndIdentifier');
            const spyUpdateProgramsDropdownList = spyOn(component, 'updateProgramsDropdownList');
            const event = { detail: { label: 'Program 1', identifier: '12345' } } as unknown as Event;
            component.isFiltersAccordionExpanded = true;
            component.onSelectProgramFamily(event);

            expect(spySelectProgramFamilyLabelAndIdentifier).toHaveBeenCalledWith('Program 1', '12345');
            expect(spyUpdateProgramsDropdownList).toHaveBeenCalled();
        });
    });

    describe('selectProgramFamilyLabelAndIdentifier method', () => {
        it('should populate selectedProgramFamilyLabel and selectedProgramFamily', () => {
            component.selectProgramFamilyLabelAndIdentifier('Program 1', '12345');
            expect(component.selectedProgramFamilyLabel).toBe('Program 1');
            expect(component.selectedProgramFamily).toBe('12345');
        });
    });

    describe('updateProgramsDropdownList method', () => {
        it('should call updateSchoolsDropdownList', () => {
            const spyUpdateSchoolsDropdownList = spyOn(component, 'updateSchoolsDropdownList');
            component.updateProgramsDropdownList();
            expect(spyUpdateSchoolsDropdownList).toHaveBeenCalled();
        });
    });

    describe('onSelectProgramsDropdown method', () => {
        it('should populate selectedPrograms', () => {
            const event = { detail: ['one', 'two', 'three'] } as unknown as Event;
            component.onSelectProgramsDropdown(event);
            expect(component.selectedPrograms).toEqual(['one', 'two', 'three']);
        });
    });

    describe('onApplyProgramsDropdown method', () => {
        it('should call updateSchoolsDropdownList', () => {
            const spyUpdateSchoolsDropdownList = spyOn(component, 'updateSchoolsDropdownList');
            component.onApplyProgramsDropdown();
            expect(spyUpdateSchoolsDropdownList).toHaveBeenCalled();
        });
    });

    describe('updateSchoolsDropdownList method', () => {
        it('should call updateTeachersDropdownList', () => {
            const spyUpdateTeachersDropdownList = spyOn(component, 'updateTeachersDropdownList');
            component.updateSchoolsDropdownList();
            expect(spyUpdateTeachersDropdownList).toHaveBeenCalled();
        });
    });

    describe('onSelectSchoolsDropdown method', () => {
        it('should populate selectedSchools', () => {
            const event = { detail: ['one', 'two', 'three'] } as unknown as Event;
            component.onSelectSchoolsDropdown(event);
            expect(component.selectedSchools).toEqual(['one', 'two', 'three']);
        });
    });

    describe('onApplyProgramsDropdown method', () => {
        it('should call updateSchoolsDropdownList', () => {
            const spyUpdateSchoolsDropdownList = spyOn(component, 'updateSchoolsDropdownList');
            component.onApplyProgramsDropdown();
            expect(spyUpdateSchoolsDropdownList).toHaveBeenCalled();
        });
    });

    describe('updateTeachersDropdownList method', () => {
        it('should call updateClassesDropdownList', () => {
            const spyUpdateClassesDropdownList = spyOn(component, 'updateClassesDropdownList');
            component.updateClassesDropdownList();
            expect(spyUpdateClassesDropdownList).toHaveBeenCalled();
        });
    });

    describe('onSelectTeachersDropdown method', () => {
        it('should populate selectedTeachers', () => {
            const event = { detail: ['one', 'two', 'three'] } as unknown as Event;
            component.onSelectTeachersDropdown(event);
            expect(component.selectedTeachers).toEqual(['one', 'two', 'three']);
        });
    });

    describe('onApplyTeachersDropdown method', () => {
        it('should call updateSchoolsDropdownList', () => {
            const spyUpdateClassesDropdownList = spyOn(component, 'updateClassesDropdownList');
            component.onApplyTeachersDropdown();
            expect(spyUpdateClassesDropdownList).toHaveBeenCalled();
        });
    });

    describe('onSelectClassesDropdown method', () => {
        it('should populate selectedClasses', () => {
            const event = { detail: ['one', 'two', 'three'] } as unknown as Event;
            component.onSelectClassesDropdown(event);
            expect(component.selectedClasses).toEqual(['one', 'two', 'three']);
        });
    });
});
