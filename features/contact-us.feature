Feature: ContactUs Form Submission

    @ContactUs
    Scenario Outline: Fill ContactUs Form and submit data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Contact us link
    Then I should see Get In Touch header text
    When I fill userName, userEmail, subject, message and upload file from filePath
    And I click on Submit button
    Then I should see dialog popUp to proceed and I click on proceed to ok button
    Then I should see Success! Your details have been submitted successfully
    When I click on Home button
    Then I should land on home page successfully

    Examples:
        |key            | index | 
        |ContactUs_Form | 0 | 
        |ContactUs_Form | 1 |