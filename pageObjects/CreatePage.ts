import { Locator, Page } from "@playwright/test";
import { CREATE_SELECTORS } from "../selectors/Create.selectors";
import { assertElementIsVisible } from "../utils/Assertions";
import { clickOnElement, fillElementText } from "../utils/Utils";
import data from "../data/CreateMonsters.json" assert {type:'json'}

export class CreatePage{
    readonly createTitle: Locator
    readonly monsterOne: Locator
    readonly monsterTwo: Locator
    readonly monsterThree: Locator
    readonly monsterFour: Locator
    readonly monsterFive: Locator
    readonly nameInput: Locator
    readonly monsterHP: Locator
    readonly monsterAttack: Locator
    readonly monsterDefense: Locator
    readonly monsterSpeed: Locator
    readonly createButton: Locator
    readonly favoriteButton: Locator
    readonly deleteButton: Locator

    constructor(page: Page){
        this.createTitle = page.getByTestId(CREATE_SELECTORS.createTitle)
        this.monsterOne = page.getByTestId(CREATE_SELECTORS.monsterOne)
        this.monsterTwo = page.getByTestId(CREATE_SELECTORS.monsterTwo)
        this.monsterThree = page.getByTestId(CREATE_SELECTORS.monsterThree)
        this.monsterFour = page.getByTestId(CREATE_SELECTORS.monsterFour)
        this.monsterFive = page.getByTestId(CREATE_SELECTORS.monsterFive)
        this.nameInput = page.getByRole('textbox', {name:CREATE_SELECTORS.nameInput})
        this.monsterHP = page.getByTestId(CREATE_SELECTORS.monsterHP).locator('#outlined-required')
        this.monsterAttack = page.getByTestId(CREATE_SELECTORS.monsterAttack).locator('#outlined-required')
        this.monsterDefense = page.getByTestId(CREATE_SELECTORS.monsterDefense).locator('#outlined-required')
        this.monsterSpeed = page.getByTestId(CREATE_SELECTORS.monsterSpeed).locator('#outlined-required')
        this.createButton = page.getByTestId(CREATE_SELECTORS.createButton)
        this.favoriteButton = page.getByTestId(CREATE_SELECTORS.favoriteButton).first()
        this.deleteButton = page.getByTestId(CREATE_SELECTORS.deleteButton).first()
    }

    async createMonster(){
        await assertElementIsVisible(this.createTitle)
        await clickOnElement(this.monsterTwo)
        await fillElementText(this.nameInput, data.monsterData.Name)
        await fillElementText(this.monsterHP, data.monsterData.HP)
        await fillElementText(this.monsterAttack, data.monsterData.Attack)
        await fillElementText(this.monsterDefense, data.monsterData.Defense)
        await fillElementText(this.monsterSpeed, data.monsterData.Speed)
        await clickOnElement(this.createButton)

        await assertElementIsVisible(this.favoriteButton)
    }

    async setFavoriteMonster(){
        await assertElementIsVisible(this.favoriteButton)
        await clickOnElement(this.favoriteButton)
    }

    async deleteMonster(){
        await assertElementIsVisible(this.deleteButton)
        await clickOnElement(this.deleteButton)
    }
}