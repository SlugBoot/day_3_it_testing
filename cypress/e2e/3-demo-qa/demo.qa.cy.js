/// <reference types="cypress" />

const { buttonsPage } = require("../../pageObjects/buttonsPage");
const { checkBoxPage } = require("../../pageObjects/checkBoxPage");
const { radioButtonPage } = require("../../pageObjects/radioButtonPage");
const { tablePage } = require("../../pageObjects/tablePage");
const { textBoxPage } = require("../../pageObjects/textBoxPage");



// Welcome to Cypress!
//
// This spec file contains a variety of sample tests
// for a todo list app that are designed to demonstrate
// the power of writing tests in Cypress.
//
// To learn more about how Cypress works and
// what makes it such an awesome testing tool,
// please read our getting started guide:
// https://on.cypress.io/introduction-to-cypress

describe('Demo QA', () => {

    context('Text Box tests', () => {
        beforeEach(() => {
            textBoxPage.visit();
        })


        it('Input information and validate', () => {
            // Set full name value
            // cy.get("input[id='userName']").type("Jānis Cimze")
            textBoxPage.userNameField.type("Jānis Cimze");
            // Set email value
            textBoxPage.emailField.type("email@email.lv");
            // cy.get("input[id='userEmail']").type("email@email.lv")
            // Set Current address value
            // cy.get("textarea[id='currentAddress']").type("Talsu iela 304, Ventspils")
            textBoxPage.currentAddressField.type("Talsu iela 304, Ventspils");
            // Set permanent address value
            // cy.get("textarea#permanentAddress").type("Inženieru iela 101, Ventspils")
            textBoxPage.permanentAddressField.type("Inženieru iela 101, Ventspils");
            // Click on Submit
            textBoxPage.submitButton.click();
            // Validate inputs
            textBoxPage.nameOutput.should("have.text", "Name:Jānis Cimze");
            textBoxPage.emailOutput.should("have.text", "Email:email@email.lv");
            textBoxPage.currentAddressOutput.should("contain.text", "Current Address :Talsu iela 304, Ventspils");
            textBoxPage.permanentAddressOutput.should("contain.text", "Permananet Address :Inženieru iela 101, Ventspils");
        })

        // pierakstot .only un .skip var izpildīt tikai to vai izlaist noteiktu testa gadījumu
        it('Incorrect email', () => {
            textBoxPage.emailField.should("not.have.class", "field-error");
            // Set incorrect email
            textBoxPage.emailField.type("aa@BB@ccc@.com");
            // Click submit button
            textBoxPage.submitButton.click();
            // Red border shown around emailField
            textBoxPage.emailField.should("have.class", "field-error");
        })
    }),

    context('Check Box tests', () => {
        beforeEach(() => {
            checkBoxPage.visit();
        });

        it('Check checkboxes', () => {
            //Expand all folders
            checkBoxPage.expandFolder("Home");
            checkBoxPage.expandFolder("Desktop");

            //Check notes, Angular
            checkBoxPage.checkCheckbox("Notes");

            checkBoxPage.expandFolder("Documents");
            checkBoxPage.expandFolder("WorkSpace");
            checkBoxPage.checkCheckbox("Angular");

            checkBoxPage.expandFolder("Office");
            checkBoxPage.checkCheckbox("Private");

            checkBoxPage.expandFolder("Downloads");
            checkBoxPage.checkCheckbox("Excel File.doc");
            //Validate

            // You have selected : notes angular private excelFile
            checkBoxPage.resultsOutput.should("contain.text", "You have selected :notesangularprivateexcelFile");
            checkBoxPage.textSuccess.should("contain.text", "notes");
            checkBoxPage.textSuccess.should("contain.text", "angular");
            checkBoxPage.textSuccess.should("contain.text", "private");
            checkBoxPage.textSuccess.should("contain.text", "excelFile");
            
        });
    }),



    context('Radio Button tests', () => {
        beforeEach(() => {
            radioButtonPage.visit();
        });

        it("Radio Button tests",() =>{
            radioButtonPage.yesButton.click();
            radioButtonPage.textSuccess.should("have.text", "Yes");

            radioButtonPage.impressiveButton.click();
            radioButtonPage.textSuccess.should("have.text", "Impressive");
           

            radioButtonPage.noButton.should("have.class", "disabled");
            radioButtonPage.noButton.should("be.disabled");
        });
    }),

    context('Button buttons tests', () => {
        beforeEach(() => {
            buttonsPage.visit();
        });
    
        it("Button buttons tests", () =>{
            buttonsPage.doubleClickButton.dblclick();
            buttonsPage.doubleClickButton.should("be.visible");

            buttonsPage.rightClickButton.rightclick();
            buttonsPage.rightClickMessage.should("be.visible");

            buttonsPage.dynamicClickButton.click();
            buttonsPage.dynamicClickMessage.should("be.visible");
        });
    }),

    context('WebTable tests', () => {
        beforeEach(() => {
            tablePage.visit();
        });

        it('Add new entry and validate', () => {

            const testData = {
                name: "Jānis",
                lastName: "Cimze",
                email: "email@email.com",
                age: "25",
                salary: "420",
                department: "Bingus"
            }
            // Click on 'Add' button
            tablePage.addNewRecordButton.click();
            // Set first name
            tablePage.inputFirstName.type(testData.name);
            // Set last name
            tablePage.inputLastName.type(testData.lastName);
            // Set email
            tablePage.inputEmail.type(testData.email);
            // Set age
            tablePage.inputAge.type(testData.age);
            // Set salary
            tablePage.inputSalary.type(testData.salary);
            // Set Department
            tablePage.inputDepartment.type(testData.department);
            // Click on 'Submit' button
            tablePage.submitButton.click();
            
            //Search by using email previously entered
            tablePage.searchBox.type(testData.email);
            // tablePage.searchButton.click();

            // Validate that we see 1 row
            tablePage.rows.should("have.length", "1");
            
            // Validate that this row contains previously entered info
            tablePage.rowCellsBasedOnIndex(0).should("have.text", testData.name);
            tablePage.rowCellsBasedOnIndex(1).should("have.text", testData.lastName);
            tablePage.rowCellsBasedOnIndex(2).should("have.text", testData.age);
            tablePage.rowCellsBasedOnIndex(3).should("have.text", testData.email);
            tablePage.rowCellsBasedOnIndex(4).should("have.text", testData.salary);
            tablePage.rowCellsBasedOnIndex(5).should("have.text", testData.department);


            //validate
        });

        it.only('Delete items', () => {
            tablePage.rows.should("have.length", 3);

            tablePage.deleteRows(1);
           
            tablePage.rows.should("have.length", 2);
        });
    })
})