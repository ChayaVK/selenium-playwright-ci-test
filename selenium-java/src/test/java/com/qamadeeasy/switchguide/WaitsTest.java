package com.qamadeeasy.switchguide;

import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.Test;

public class WaitsTest extends BaseTest {

    @Test
    public void waitsInSelenium() {
        // #region waits
        driver.get(BASE_URL + "/playground/dynamic.html");
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        // 1. Wait for an element to appear (the report takes 3 seconds)
        driver.findElement(By.id("start-load")).click();
        By reportBox = By.cssSelector("[data-testid='report']");
        WebElement report = wait.until(
                ExpectedConditions.visibilityOfElementLocated(reportBox));
        System.out.println("1. " + report.getText());

        // 2. Wait for a button to become enabled (about 4 s after page load)
        wait.until(ExpectedConditions.elementToBeClickable(By.id("enable-later")))
            .click();
        System.out.println("2. Continue clicked");

        // 3. Wait for text to change (Packed, Shipped, ... Delivered)
        driver.findElement(By.id("track")).click();
        wait.until(ExpectedConditions.textToBe(By.id("status"), "Delivered"));
        String status = driver.findElement(By.id("status")).getText();
        System.out.println("3. Status: " + status);

        // 4. Wait for something to disappear (the banner goes after 2 s)
        driver.findElement(By.id("close-banner")).click();
        wait.until(ExpectedConditions.invisibilityOfElementLocated(
                By.cssSelector("[data-testid='promo-banner']")));
        System.out.println("4. Banner gone");

        // 5. Wait for a number of items (one added every half second)
        driver.findElement(By.id("add-items")).click();
        By items = By.cssSelector("#items li");
        wait.until(ExpectedConditions.numberOfElementsToBe(items, 5));
        System.out.println("5. Items: " + driver.findElements(items).size());
        // #endregion
        Assert.assertEquals(driver.findElements(items).size(), 5);
    }
}
