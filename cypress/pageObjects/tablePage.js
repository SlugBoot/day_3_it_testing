import { BasePage } from "./basePage";

export class tablePage extends BasePage{
    static get url(){
        return "/webtables";
    }

    static get addNewRecordButton(){
        return cy.get("#addNewRecordButton");
    }

    static get inputFirstName(){
        return cy.get("input#firstName");
    }

    static get inputLastName(){
        return cy.get("input#lastName");
    }

    static get inputEmail(){
        return cy.get("input#userEmail");
    }

    static get inputAge(){
        return cy.get("input#age");
    }

    static get inputSalary(){
        return cy.get("input#salary");
    }

    static get inputDepartment(){
        return cy.get("input#department");
    }

    static get submitButton(){
        return cy.get("button#submit");
    }

    static get searchBox(){
        return cy.get("input#searchBox");
    }

    // static get searchButton(){
    //     return cy.get("button#basic-addon2");
    // }

    static get rows(){
        return cy.get("tbody tr");
    }

    static get rowCells(){
        return cy.get('tbody tr td');
    }

    static rowCellsBasedOnIndex(index){
        return this.rowCells.eq(index);
    }


    static deleteRows(index){
        this.rows.eq(index).find(`#delete-record-${index+1}`).click();
    }
}