package com.qamadeeasy.switchguide;

import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

public class RunnerTest extends BaseTest {

    // #region hooks
    @BeforeClass(alwaysRun = true)
    public void beforeAll() {
        System.out.println("Before all tests in this class");
    }
    // #endregion

    // #region group
    @Test(groups = "smoke", retryAnalyzer = RetryOnce.class)
    public void homePageLoads() {
        driver.get(BASE_URL + "/");
        System.out.println("Title: " + driver.getTitle());
        Assert.assertTrue(driver.getTitle().contains("QAMadeEasy Shop"));
    }
    // #endregion

    // #region data
    @DataProvider(name = "badLogins")
    public Object[][] badLogins() {
        return new Object[][] {
            {"wrong password", "customer@qamadeeasy.shop", "nope",
                "Email or password is incorrect"},
            {"unknown user", "nobody@qamadeeasy.shop", "Customer@123",
                "Email or password is incorrect"},
            {"locked account", "locked@qamadeeasy.shop", "Locked@123",
                "This account is locked. Please contact support."},
        };
    }

    @Test(dataProvider = "badLogins")
    public void loginShowsError(String name, String email, String password,
                                String expected) {
        driver.get(BASE_URL + "/login");
        driver.findElement(By.id("email")).sendKeys(email);
        driver.findElement(By.id("password")).sendKeys(password);
        driver.findElement(By.id("login-button")).click();
        WebElement error = new WebDriverWait(driver, Duration.ofSeconds(5))
                .until(ExpectedConditions.visibilityOfElementLocated(
                        By.cssSelector("[data-testid='login-error']")));
        System.out.println(name + " -> " + error.getText());
        Assert.assertEquals(error.getText(), expected);
    }
    // #endregion
}
