// Task 1: Build a function-based console log message generator
function consoleStyler(color, background, fontSize, txt) {

    // Create the message variable
    let message = "%c" + txt;

    // Create the style variable and assign text color
    let style = `color: ${color};`;

    // Append background and font size using +=
    style += `background: ${background};`;
    style += `font-size: ${fontSize};`;

    // Log the styled message
    console.log(message, style);
}


// Task 2: Build another console log message generator
function celebrateStyler(reason) {

    // Create a fontStyle variable
    let fontStyle = "color: tomato; font-size: 50px";

    // Conditional logic
    if (reason === "birthday") {
        console.log(`%cHappy birthday`, fontStyle);
    } 
    else if (reason === "champions") {
        console.log(`%cCongrats on the title!`, fontStyle);
    } 
    else {
        console.log(`%cCelebration time!`, fontStyle);
    }
}


// Task 3: Run both functions
consoleStyler('#1d5c63', '#ede6db', '40px', 'Congrats!');
celebrateStyler('birthday');


// Task 4: Combine both functions
function styleAndCelebrate(color, background, fontSize, txt, reason) {

    // Call consoleStyler with first four parameters
    consoleStyler(color, background, fontSize, txt);

    // Call celebrateStyler with last parameter
    celebrateStyler(reason);
}


// Call styleAndCelebrate with provided arguments
styleAndCelebrate('#ef7c8e', '#fae8e0', '30px', 'You made it!', 'champions');
