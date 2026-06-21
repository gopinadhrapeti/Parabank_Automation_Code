import {
    Given,
    When,
    Then,
    setDefaultTimeout
} from "@cucumber/cucumber";

import {
    chromium,
    Browser,
    Page
} from "playwright";

import { LandingPage } from "../pages/LandingPage";
import { RegisterPage } from "../pages/RegisterPage";
import { LoginPage } from "../pages/LoginPage";
import { AccountPage } from "../pages/AccountPage";

setDefaultTimeout(60000);

let browser: Browser;
let page: Page;

const username = "user" + Date.now();
const password = "Password@123";

Given("User opens Parabank", async function () {

    browser = await chromium.launch({
        headless: false
    });

    page = await browser.newPage();

    await new LandingPage(page).openApplication();
});

When("User registers a new account", async function () {

    await new RegisterPage(page)
        .register(username, password);
});

When("User logs in", async function () {

    const loginPage = new LoginPage(page);

    await loginPage.logout();

    await loginPage.login(
        username,
        password
    );
});

Then("User prints account balance", async function () {

    await new AccountPage(page)
        .printBalance();

    await browser.close();
});