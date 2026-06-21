import { Page } from "playwright";

export class AccountPage {

    constructor(private page: Page) {}

    async printBalance() {

        const balance = await this.page
            .locator("tbody tr td")
            .nth(1)
            .textContent();

        console.log("Account Balance:", balance);

        await this.page.screenshot({
            path: "screenshots/account-balance.png",
            fullPage: true
        });
    }
}