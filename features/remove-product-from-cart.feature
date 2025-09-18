Feature: Remove Products from Cart on Automation Exercise

    @RemoveProductFromCart
    Scenario Outline: Remove Products from cart with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I Hover over first product and click Add to cart
    Then I should see Your product has been added to cart
    When I Click Continue Shopping button
    Then Product added dialog should disappear
    When I Click on Cart button
    Then Verify that cart page is displayed
    When I Click X button corresponding to particular product
    Then Verify that product is removed from the cart

    Examples:
    | key             | index |
    | Product_ToCart  |  0    | 