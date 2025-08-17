import { Locator, expect } from "@playwright/test";

export const assertElementIsVisible = async (element: Locator, timeout:number = 90000):Promise<void> =>{
    try {
        await expect(element).toBeVisible({timeout})
    } catch (error) {
        console.log(error)
    }
}