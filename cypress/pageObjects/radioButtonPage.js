import { BasePage } from "./basePage";

export class radioButtonPage extends BasePage {
    
    static get url(){
        return "/radio-button";
    }

    static get yesButton(){
        return cy.get("#yesRadio");
    }

    static get textSuccess(){
        return cy.get(".text-success");
    }

    static get impressiveButton(){
        return cy.get("#impressiveRadio");
    }

    static get noButton(){
        return cy.get("#noRadio");
    }

    
}