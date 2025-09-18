Feature: Add Products to Cart on Automation Exercise

    @AddToCart
    Scenario Outline: Add Products to cart with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Products button
    Then I should navigated to ALL PRODUCTS page successfully
    And The products list is visible
    When I Hover over first product and click Add to cart
    Then I should see Your product has been added to cart
    When I Click Continue Shopping button
    Then Product added dialog should disappear
    When I Hover over second product and click Add to cart
    Then I should see Your product has been added to cart
    When I Click View Cart button
    Then Verify both products are added to Cart
    And Verify their prices, quantity and total price
    

    Examples:
        | key             | index |
        | Product_ToCart  |  0    | 
