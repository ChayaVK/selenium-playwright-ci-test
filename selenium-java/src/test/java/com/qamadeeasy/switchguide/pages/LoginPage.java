package com.qamadeeasy.switchguide.pages;

import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class LoginPage {
    private final WebDriver driver;
    private final WebDriverWait wait;
    private final By email = By.id("email");
    private final By password = By.id("password");
    private final By loginButton = By.id("login-button");
    private final By userMenu = By.cssSelector("[data-testid='user-menu']");

    public LoginPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(5));
    }

    public LoginPage open() {
        driver.get("http://localhost:3000/login");
        return this;
    }

    public void loginAs(String user, String pass) {
        driver.findElement(email).sendKeys(user);
        driver.findElement(password).sendKeys(pass);
        driver.findElement(loginButton).click();
        // the shop leaves the login page: wait until it has, then for the
        // next page's header to show the user (the header is drawn by script)
        wait.until(ExpectedConditions.not(
                ExpectedConditions.urlContains("/login")));
        wait.until(ExpectedConditions
                .textToBePresentInElementLocated(userMenu, "Hi"));
    }
}
