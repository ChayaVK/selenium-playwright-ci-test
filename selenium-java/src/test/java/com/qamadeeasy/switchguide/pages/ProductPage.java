package com.qamadeeasy.switchguide.pages;

import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class ProductPage {
    private final WebDriver driver;
    private final WebDriverWait wait;
    private final By search = By.cssSelector("[data-testid='header-search']");
    private final By addButton = By.id("add");
    private final By toast = By.cssSelector("[data-testid='toast']");
    private final By resultCount = By.cssSelector("[data-testid='result-count']");

    public ProductPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(5));
    }

    public ProductPage openFromSearch(String productName) {
        driver.findElement(search).sendKeys(productName, Keys.ENTER);
        // wait for the search results page to open (the URL changes first),
        // then for its results, not the page we were already on
        wait.until(ExpectedConditions.urlContains("search="));
        wait.until(ExpectedConditions.textToBePresentInElementLocated(
                resultCount, "for \"" + productName + "\""));
        wait.until(ExpectedConditions.elementToBeClickable(
                By.linkText(productName))).click();
        return this;
    }

    public String addToCart() {
        wait.until(ExpectedConditions.elementToBeClickable(addButton)).click();
        return wait.until(ExpectedConditions.visibilityOfElementLocated(toast))
                   .getText();
    }
}
