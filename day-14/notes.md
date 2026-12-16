
# Student Registration Demo

## Overview
Student Registration Demo is a simple registration form created using HTML5 and CSS3 as part of the Tech Fellows 90-Day Program. It is designed for practicing form elements, input validation, semantic HTML, and web accessibility.

**Note:** This is a practice project. It does not save or process registration details.

## Features
- Student personal information form
- Full name and email input fields
- Phone number with 10-digit validation
- Date of birth selection
- Password field with minimum 8 characters
- Age validation between 16 and 40
- Website URL input
- Course selection dropdown
- Online and offline study mode selection
- Learning goals textarea
- Required field validation
- Accessible labels connected to form controls
- Fieldsets and legends for grouping related fields
- Keyboard navigation support
- Visible keyboard focus indicators
- Password hint using aria-describedby

## Technologies Used
- HTML5
- CSS3

## Project Structure
registration-form/
├── index.html
├── style.css
└── README.md

## How to Run
1. Download or clone this repository.
2. Open the registration-form folder.
3. Open index.html in your web browser.
4. Use the form to test different input fields and validation.

## Accessibility Improvements
- Added visible labels for form controls.
- Matched every label's for attribute with the corresponding input id.
- Used appropriate HTML input types.
- Added fieldsets and legends.
- Added keyboard navigation support.
- Added visible focus indicators using CSS.
- Used aria-describedby for the password hint.
- Added required field indicators.

## Lighthouse Test Results

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 90 |

## HTML Validation
- Validator: W3C HTML Validator
- Result: Passed
- Errors: 0
- Warnings: 0

## Known Limitations
- This is a demonstration project.
- Registration information is not stored in a database.
- No backend or authentication system is connected.

## Learning Outcome
Through this project, I practiced HTML form elements, input types, validation attributes, semantic HTML, CSS focus styles, keyboard accessibility, and HTML validation as part of the Tech Fellows 90-Day Program.
