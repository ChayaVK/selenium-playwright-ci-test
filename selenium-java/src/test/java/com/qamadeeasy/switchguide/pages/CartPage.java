package com.qamadeeasy.switchguide.pages;

import java.time.Duration;
import java.util.List;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class CartPage {
    private final WebDriver driver;
    private final WebDriverWait wait;
    private final By rows = By.cssSelector("[data-testid='cart-row']");

    public CartPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(5));
    }

    public CartPage open() {
        driver.get("http://localhost:3000/cart");
        return this;
    }

    // Selenium has no API client, so ask the browser to call the shop's API.
    // The browser sends the logged-in user's cookie with the request.
    public CartPage emptyCart() {
        ((JavascriptExecutor) driver).executeAsyncScript(
            "const done = arguments[arguments.length - 1];"
            + "fetch('/api/cart', { method: 'DELETE' }).finally(() => done());");
        return this;
    }

    public boolean hasProduct(String productName) {
        List<WebElement> all = wait.until(
                ExpectedConditions.visibilityOfAllElementsLocatedBy(rows));
        return all.stream().anyMatch(r -> r.getText().contains(productName));
    }
}
