---
title: "Day 6 - JavaScript Events and Form Validation"
date: 2026-12-29
tags: [javascript, events, event-listeners, form-validation, dom]
---

# Day 6 - JavaScript Events and Form Validation

## 1. Aim

To understand JavaScript event handling and form validation, and to develop an interactive registration form that checks user input before submission.

## 2. Topics Learned

- JavaScript event handling.
- Event listeners using addEventListener().
- Click, mouseover, keyboard, blur, submit and reset events.
- Form submission handling.
- Client-side form validation.
- Validating name, email and password fields.
- Preventing default form submission using preventDefault().
- Displaying error and success messages.
- Updating webpage elements through DOM manipulation.

## 3. Practical Implementation

The following tasks were performed:

1. Created a student registration form using HTML.
2. Styled the form using CSS.
3. Added JavaScript event listeners to handle user interactions.
4. Validated the name field to check that a valid name was entered.
5. Checked the email field using a validation pattern.
6. Checked password length and confirmed that both password fields matched.
7. Used preventDefault() to stop the form from submitting before validation.
8. Displayed error messages for invalid inputs.
9. Displayed a success message when all fields were valid.
10. Demonstrated click, mouseover and keyboard events.

## 4. Files Created

- index.html - Registration form structure.
- style.css - Form styling and responsive layout.
- script.js - Event handling and form validation.

## 5. What I Learned

- Event listeners allow JavaScript to respond to user actions.
- The submit event can be used to validate form data.
- preventDefault() prevents the browser's default form submission behaviour.
- Regular expressions can help validate email formats.
- DOM manipulation can display validation messages dynamically.
- Client-side validation improves the user experience.

## 6. Problems Faced

- Handling form submission without refreshing the webpage.
- Checking whether input fields were empty.
- Validating email format correctly.
- Ensuring that password and confirm-password values matched.
- Displaying error messages beside the appropriate fields.

## 7. Solutions

- Used preventDefault() inside the submit event listener.
- Checked input values using trim().
- Used a regular expression to check the email format.
- Compared the password and confirm-password values.
- Used DOM methods to display and clear validation messages.

## 8. Testing

- Tested the form with empty input fields.
- Entered an invalid email address.
- Tested passwords shorter than 8 characters.
- Entered mismatching passwords.
- Submitted the form with valid details.
- Tested the click, mouseover and keyboard events.
- Checked the layout on different screen sizes.

## 9. Outcome

Successfully developed an interactive student registration form using HTML, CSS and JavaScript. Practised event listeners, form submission handling, input validation and dynamic error messages.

## 10. Homework

1. Practise different JavaScript event types.
2. Add additional validation rules to the registration form.
3. Explore change and input events.
4. Learn about event bubbling and event delegation.
5. Improve the registration form with additional fields.

## 11. Conclusion

Today, I learned how JavaScript events make webpages interactive and how form validation helps check user input before submission. I gained practical experience using event listeners, preventDefault(), DOM manipulation and validation techniques.

Day 6 completed - JavaScript Events and Form Validation.
