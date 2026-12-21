import java.util.List;

public class JavaBasics {

    // #region class
    static class Product {
        private final String name;
        private final double price;
        Product(String name, double price) {
            this.name = name;
            this.price = price;
        }
        String label() { return name + " costs Rs " + price; }
    }
    // #endregion

    // #region method
    static double addTax(double price, double rate) {
        return price + price * rate;
    }
    // #endregion

    public static void main(String[] args) {
        // #region vars
        String shopName = "QAMadeEasy Shop";
        int itemCount = 3;
        final double TAX = 0.18;
        boolean loggedIn = true;
        System.out.println(shopName + " has " + itemCount + " items in the cart");
        // #endregion

        // #region loop
        List<String> browsers = List.of("chromium", "firefox", "webkit");
        for (String browser : browsers) {
            System.out.println("Run on " + browser);
        }
        // #endregion

        System.out.println(addTax(1000, TAX));
        System.out.println(new Product("Aero Wireless Mouse", 1499).label());
        System.out.println("Logged in: " + loggedIn);
    }
}
