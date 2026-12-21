package com.qamadeeasy.switchguide;

import com.qamadeeasy.switchguide.pages.CartPage;
import com.qamadeeasy.switchguide.pages.LoginPage;
import com.qamadeeasy.switchguide.pages.ProductPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class CartTest extends BaseTest {

    @Test
    public void customerCanAddAProductToTheCart() {
        new LoginPage(driver).open()
                .loginAs("kabir.bose@example.com", "Customer@123");
        new CartPage(driver).emptyCart();          // start from an empty cart

        String message = new ProductPage(driver)
                .openFromSearch("Aero Wireless Mouse")
                .addToCart();
        System.out.println("Toast: " + message);
        Assert.assertEquals(message, "Added to cart");

        boolean inCart = new CartPage(driver).open()
                .hasProduct("Aero Wireless Mouse");
        System.out.println("Mouse in cart: " + inCart);
        Assert.assertTrue(inCart);
    }
}
