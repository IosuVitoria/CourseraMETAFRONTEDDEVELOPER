**Introduction:**

*In this lab, you’ll style an HTML page using CSS. This lab will help you understand how to apply styling rules to elements using various selectors like element, class, ID, and descendant selectors.*

**Goal:**

- The goal of this lab is to help you practice applying CSS styling rules to an HTML document. By the end of the lab, you will gain experience using various CSS selectors to style elements and improve the visual presentation of a restaurant menu page.

**Objectives:**

1. Define and apply CSS styling rules using element, ID, class, and descendant selectors.
2. Align text and center an image using CSS properties.
3. Use specific colors and font sizes to highlight content on the webpage.  

**Instructions:**

*Part 1:  Style the HTML Page Using CSS:*

1. Open the styles.css file present under the PROJECT folder. This is where you’ll add all the CSS rules for styling the HTML elements on the page.

Set the background color for the body element: Add a CSS rule for the body element and set its background color to #E0E0E2. This will add a light gray background to the entire page. 

Style the main heading (h1 element): Add a CSS rule for the h1 element to set its text color to #721817, a dark red, to make the main heading stand out.

Style the subheadings (h2 elements): Add a CSS rule for the h2 elements to set their text color to #721817, the same color used for the h1 heading, for a cohesive look.   

Center-align text with the .center-text class: Add a CSS rule for the .center-text class to align any text within elements using this class to the center.

Center the logo image using the #logo ID: Add a CSS rule for the element with the ID logo. Set its left and right margins to auto and change its display property to block to center the image horizontally.

Style span elements within h2 tags: Add a CSS rule for all span elements that are direct children of h2 elements. Set their text color to #FA9F42 (a warm orange) and font size to 0.75em to make the NEW labels distinct.

Style the copyright text using the #copyright ID: Add a CSS rule targeting the element with the ID copyright to set its top padding to 12px for spacing. Also, set the font size to 0.75em for a smaller, more subtle appearance. 

After successfully modifying the styles.css file, navigate to File > Save to save changes in the file.

Part 2:  Preview Your Styled Page:
Start the live server:

At the bottom-right of the editor, click on the Go Live button.

Once the server is up and running, you will see an exposed port number (e.g., 5500,5501, and so forth). This means your server is now live.

Open the browser preview: At the middle-left of the editor, click on the Browser Preview button to open a new Browser Preview tab.

Enter the URL in the browser: In the browser, enter the following URL format (replacing <exposed port> with the actual port number shown in the editor): http://localhost:<exposed port>

Verify your styles: Check and verify that the webpage displays the updated styles, including background color, text alignment, font color, and size.

Close the server after completing the lab: Once you’re done with the lab, make sure to close the server to free up the port: 

Click on the exposed port number (e.g., 5500,5501, and so forth) at the bottom-right of VSCode. 

You should see a notification confirming that the server is now offline (stopped). 

Key Takeaways:
CSS enables precise control over the appearance of HTML elements through various selectors and properties.

Different selectors, such as element, ID, class, and descendant selectors, allow for targeted styling based on the type and location of HTML elements. 

Aligning elements, setting colors, and adjusting font sizes contribute significantly to a webpage's visual structure and user experience.

Final Step: Submit Your Code:

Go to File > Save to ensure your work is saved.

Submit your assignment: Click the "Submit Assignment" button in the Lab toolbar.  

Your code will be autograded and feedback will be available shortly on the Grades tab.