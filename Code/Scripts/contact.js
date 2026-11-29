/*
    Jahleel Roberts  - 2307549
    Toni-Ann Hepburn - 1901760
    Matthew Sullivan  - 2307072
    Nicholas Rose    - 2405383

    Mon @6pm
    Web Programming UE1
    November 26, 2026
    Group Assignment
*/

//Just used to send emails from contact page
document.getElementById("user_contact").addEventListener('submit', function(e) {
    e.preventDefault(); // Stop standard form submission

    const recipient = "robertsjahleel002@gmail.com"; // using own email for test purposes
                                                     // Live implementation would be: Herbertmorrison1976@yahoo.com
    const fname = document.getElementById("first_name").value;
    const lname = document.getElementById("last_name").value;

    const fullname = `${fname} ${lname}`;

    //Retrieving email text info
    const subject = document.getElementById("email_subject").value;
    const message = document.getElementById("email_message").value;

    //Formating the body
    const bodyText = `Name: ${fullname}\r\n\r\nMessage:\r\n${message}`;

    //Opens mailto 
    //encodeURIComponent used for special characters
    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoLink;
});