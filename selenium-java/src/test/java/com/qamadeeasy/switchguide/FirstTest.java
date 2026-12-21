package com.qamadeeasy.switchguide;

import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.Test;

public class FirstTest extends BaseTest {

    @Test
    public void customerCanLogInAndFindAProduct() {
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));

        driver.get(BASE_URL + "/login");
        driver.findElement(By.id("email")).sendKeys("customer@qamadeeasy.shop");
        driver.findElement(By.id("password")).sendKeys("Customer@123");
        driver.findElement(By.id("login-button")).click();
        // after logging in, the shop moves to the products page. Wait until
        // that page has fully loaded: its product list and its header
        wait.until(ExpectedConditions.urlContains("/products"));
        wait.until(ExpectedConditions.textToBePresentInElementLocated(
                By.cssSelector("[data-testid='result-count']"), "Showing"));
        wait.until(ExpectedConditions.textToBePresentInElementLocated(
                By.cssSelector("[data-testid='user-menu']"), "Hi, Asha"));

        driver.findElement(By.cssSelector("[data-testid='header-search']"))
              .sendKeys("mouse", Keys.ENTER);
        // wait for the search results page to open (the URL changes first),
        // then for its results, not the page we were already on
        wait.until(ExpectedConditions.urlContains("search=mouse"));
        wait.until(ExpectedConditions.textToBePresentInElementLocated(
                By.cssSelector("[data-testid='result-count']"), "for \"mouse\""));
        wait.until(ExpectedConditions.elementToBeClickable(
                By.linkText("Aero Wireless Mouse"))).click();
        // wait for the heading TEXT: right after the click, the old page's
        // heading "Products" is still visible for a moment
        wait.until(ExpectedConditions.textToBe(
                By.tagName("h1"), "Aero Wireless Mouse"));
        String heading = driver.findElement(By.tagName("h1")).getText();
        Assert.assertEquals(heading, "Aero Wireless Mouse");
    }
}
