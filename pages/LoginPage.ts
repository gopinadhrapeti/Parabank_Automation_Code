import { Page } from "playwright";

export class LoginPage {

    constructor(private page: Page) {}

    async logout() {

        await this.page.click("text=Log Out");
    }

    async login(username: string, password: string) {

        await this.page.fill(
            "input[name='username']",
            username
        );

        await this.page.fill(
            "input[name='password']",
            password
        );

        await this.page.click(
            "input[value='Log In']"
        );

        await this.page.waitForURL("**/overview.htm");
    }
}