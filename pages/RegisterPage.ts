import { Page } from "playwright";

export class RegisterPage {

    constructor(private page: Page) {}

    async register(username: string, password: string) {

        await this.page.click("text=Register");

        await this.page.fill("input[name='customer.firstName']", "John");
        await this.page.fill("input[name='customer.lastName']", "Smith");
        await this.page.fill("input[name='customer.address.street']", "Street 1");
        await this.page.fill("input[name='customer.address.city']", "Hyderabad");
        await this.page.fill("input[name='customer.address.state']", "Telangana");
        await this.page.fill("input[name='customer.address.zipCode']", "500001");
        await this.page.fill("input[name='customer.ssn']", "12345");

        await this.page.fill("input[name='customer.username']", username);

        await this.page.fill("input[name='customer.password']", password);

        await this.page.fill("input[name='repeatedPassword']", password);

        await this.page.click("input[value='Register']");

        await this.page.waitForSelector(
            "text=Your account was created successfully"
        );
    }
}