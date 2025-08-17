import {test as base} from "@playwright/test"
import { CreatePage } from '../pageObjects/CreatePage';

type Fixtures = {
    createPage:CreatePage
}

export const test = base.extend<Fixtures>({
    createPage: async ({page},use) =>{
        await page.goto('/')
        const createPage = new CreatePage(page)
        await use(createPage)
    }
})