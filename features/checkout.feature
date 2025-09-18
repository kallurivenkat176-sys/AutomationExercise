Feature: Download invoice for purchased products

    @CheckoutRegister
    Scenario Outline: Register while Checkout with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I Hover over on product and click Add to cart
    Then I should see Your product has been added to cart
    When I Click View Cart button
    Then Verify that cart page is displayed
    When I Click Proceed To Checkout
    Then I should see Register or Login account to proceed on checkout
    When I click Register or Login 
    Then I should see the signup page successfully
    When I enter username and email and I click on Signup
    Then I should see account info header after signup button click
    When I fill personal details with title,name,password,day,month,year
    And I select newsletter and offers checkboxes
    And I fill address information firstname, lastname, company, addressone, addresstwo, country, state, city, zipcode, mobilenumber
    And I click on Create Account button
    Then I should see account status
    When I click on Continue button after account creation
    Then I should see Logged in as username
    When I Click on Cart button
    Then Verify that cart page is displayed
    When I Click Proceed To Checkout
    Then Verify that the delivery address is same address filled at the time registration of account
    And Verify that the billing address is same address filled at the time registration of account
    When I Enter description in comment text area and click Place Order
    Then I should see payment page
    When I Enter payment details: Name on Card, Card Number, CVC, Expiration date
    And I Click Pay and Confirm Order button
    Then Verify success message Your order has been placed successfully!
    And Order placed Confirm
    When I Click Download Invoice button 
    Then Verify invoice is downloaded successfully
    When I Click Continue button
    Then I should see the home page successfully
    When I click on Delete Account
    Then I should see account status as deleted 
    When I click on Continue button after account deletion
    Then I should see the home page successfully

    Examples:
    | key                    |index|                
    | Invoice_Download       | 0   |


    @RegisterCheckout
    Scenario Outline: Register before Checkout with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Signup Login button
    Then I should see signUp text header
    When I enter username and email and I click on Signup
    Then I should see account info header after signup button click
    When I fill personal details with title,name,password,day,month,year
    And I select newsletter and offers checkboxes
    And I fill address information firstname, lastname, company, addressone, addresstwo, country, state, city, zipcode, mobilenumber
    And I click on Create Account button
    Then I should see account status
    When I click on Continue button after account creation
    Then I should see Logged in as username
    When I Hover over on product and click Add to cart
    Then I should see Your product has been added to cart
    When I Click View Cart button
    Then Verify that cart page is displayed
    When I Click Proceed To Checkout
    Then Verify that the delivery address is same address filled at the time registration of account
    And Verify that the billing address is same address filled at the time registration of account
    When I Enter description in comment text area and click Place Order
    Then I should see payment page
    When I Enter payment details: Name on Card, Card Number, CVC, Expiration date
    And I Click Pay and Confirm Order button
    Then Verify success message Your order has been placed successfully!
    And Order placed Confirm
    When I Click Continue button
    Then I should see the home page successfully

    Examples:
    | key                    |index|                
    | Invoice_Download       | 0   |

    @LoginCheckout
    Scenario Outline: Login before Checkout with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Signup Login button
    Then I should see login text header
    When I login with email and password and I click on Login button
    Then I should see Logged in as username
    When I Hover over on product and click Add to cart
    Then I should see Your product has been added to cart
    When I Click View Cart button
    Then Verify that cart page is displayed
    When I Click Proceed To Checkout
    Then Verify that the delivery address is same address filled at the time registration of account
    And Verify that the billing address is same address filled at the time registration of account
    When I Enter description in comment text area and click Place Order
    Then I should see payment page
    When I Enter payment details: Name on Card, Card Number, CVC, Expiration date
    And I Click Pay and Confirm Order button
    Then Verify success message Your order has been placed successfully!
    And Order placed Confirm
    When I click on Delete Account
    Then I should see account status as deleted 
    When I click on Continue button after account deletion
    Then I should see the home page successfully

    Examples:
    | key                    |index|                
    | Invoice_Download       | 0   |