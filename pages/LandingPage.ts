import { Page } from "playwright";

export class LandingPage {

    constructor(private page: Page) {}

    async openApplication() {

        await this.page.goto(
            "https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC",
            {
                waitUntil: "domcontentloaded",
                timeout: 60000
            }
        );
    }
}