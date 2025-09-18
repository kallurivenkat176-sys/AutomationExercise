Feature: Verify Product quantity on Cart

    @QuantityIncrement
    Scenario Outline: Increase product quantity with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I Click View Product for any product on home page
    Then I should landed to product detail page
    When I Increase quantity to 4
    And I Click Add to cart button
    Then I should see Your product has been added to cart
    When I Click View Cart button
    Then Verify that product is displayed in cart page with exact quantity

    Examples:
        | key             | index |
        | Product_Qty     |  0    | 
    