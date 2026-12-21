package com.qamadeeasy.switchguide;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.time.Duration;
import org.openqa.selenium.Alert;
import org.openqa.selenium.By;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.Test;

public class CommandsTest extends BaseTest {

    private WebDriverWait waitFor() {
        return new WebDriverWait(driver, Duration.ofSeconds(5));
    }

    @Test
    public void typeClickAndRead() {
        // #region basics
        driver.get(BASE_URL + "/login");
        WebElement email = driver.findElement(By.id("email"));
        email.clear();
        email.sendKeys("customer@qamadeeasy.shop");
        driver.findElement(By.id("password")).sendKeys("wrong-password");
        driver.findElement(By.id("login-button")).click();

        By errorBox = By.cssSelector("[data-testid='login-error']");
        WebElement error = waitFor().until(
                ExpectedConditions.visibilityOfElementLocated(errorBox));
        System.out.println("Error text: " + error.getText());
        System.out.println("Email value: " + email.getAttribute("value"));
        System.out.println("Error shown: " + error.isDisplayed());
        // #endregion
        Assert.assertTrue(error.isDisplayed());
    }

    @Test
    public void dropdown() {
        // #region dropdown
        driver.get(BASE_URL + "/playground/dropdowns.html");
        Select country = new Select(driver.findElement(By.id("country")));
        country.selectByVisibleText("India");
        String shown = driver.findElement(
                By.cssSelector("[data-testid='country-value']")).getText();
        System.out.println("Selected country: " + shown);
        // #endregion
        Assert.assertEquals(shown, "India");
    }

    @Test
    public void confirmDialog() {
        // #region alert
        driver.get(BASE_URL + "/playground/dialogs.html");
        driver.findElement(By.id("confirm-btn")).click();
        Alert alert = waitFor().until(ExpectedConditions.alertIsPresent());
        System.out.println("Dialog says: " + alert.getText());
        alert.accept();                               // click OK
        String result = driver.findElement(By.id("result")).getText();
        System.out.println("Result: " + result);
        // #endregion
        Assert.assertEquals(result, "You clicked OK");
    }

    @Test
    public void frame() {
        // #region frame
        driver.get(BASE_URL + "/playground/frames.html");
        driver.switchTo().frame("newsletter");        // go into the frame
        driver.findElement(By.id("nl-email")).sendKeys("asha@example.com");
        driver.findElement(By.cssSelector("button[type='submit']")).click();
        String msg = driver.findElement(By.id("msg")).getText();
        driver.switchTo().defaultContent();           // come back out
        System.out.println("Frame message: " + msg);
        // #endregion
        Assert.assertEquals(msg, "Subscribed: asha@example.com");
    }

    @Test
    public void newTab() {
        // #region tab
        driver.get(BASE_URL + "/playground/windows.html");
        String original = driver.getWindowHandle();
        driver.findElement(By.linkText("Open terms in a new tab")).click();
        waitFor().until(ExpectedConditions.numberOfWindowsToBe(2));
        for (String handle : driver.getWindowHandles()) {
            if (!handle.equals(original)) driver.switchTo().window(handle);
        }
        String heading = waitFor().until(ExpectedConditions
                .visibilityOfElementLocated(By.tagName("h1"))).getText();
        System.out.println("New tab heading: " + heading);
        driver.close();                               // close the new tab
        driver.switchTo().window(original);           // go back
        // #endregion
        Assert.assertEquals(heading, "Terms and conditions");
    }

    @Test
    public void upload() throws Exception {
        // #region upload
        driver.get(BASE_URL + "/playground/upload.html");
        // Selenium needs the file's full path
        File resume = new File("../files/resume.txt");
        driver.findElement(By.id("file-single"))
              .sendKeys(resume.getCanonicalPath());
        driver.findElement(By.cssSelector("#single button[type='submit']"))
              .click();
        By uploaded = By.cssSelector("[data-testid='uploaded-file']");
        WebElement item = waitFor().until(
                ExpectedConditions.visibilityOfElementLocated(uploaded));
        System.out.println("Uploaded: " + item.getText());
        // #endregion
        Assert.assertTrue(item.getText().contains("resume.txt"));
    }

    @Test
    public void hoverAndScreenshot() throws Exception {
        // #region hover
        driver.get(BASE_URL + "/playground/hover.html");
        // the page draws its header with script, which moves the content down:
        // wait for it first, so the mouse lands on the button and stays there
        waitFor().until(ExpectedConditions.presenceOfElementLocated(
                By.cssSelector("header.site-header")));
        By categories = By.xpath("//button[contains(.,'Categories')]");
        WebElement menuButton = driver.findElement(categories);
        new Actions(driver).moveToElement(menuButton).perform();
        By hoverMenu = By.cssSelector("[data-testid='hover-menu']");
        WebElement menu = waitFor().until(
                ExpectedConditions.visibilityOfElementLocated(hoverMenu));
        System.out.println("Menu visible after hover: " + menu.isDisplayed());

        File shot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
        Path target = Path.of("target", "hover.png");
        Files.copy(shot.toPath(), target, StandardCopyOption.REPLACE_EXISTING);
        System.out.println("Screenshot saved: " + Files.exists(target));
        // #endregion
        Assert.assertTrue(menu.isDisplayed());
    }
}
