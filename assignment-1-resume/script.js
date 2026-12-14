// Use jQuery to connect the print button to the browser's print dialog.
if (window.jQuery) {
    $("#print-page").prop("hidden", false).on("click", function () {
        window.print();
    });
}

if (window.jQuery) {
    $("#contact-form").on("submit", function (event) {
        event.preventDefault();
        const name = $("#contact-name").val();
        const email = $("#contact-email").val();
        const message = $("#contact-message").val();
        $("#contact-preview")
            .text("Name: " + name + "\nEmail: " + email + "\nMessage: " + message)
            .prop("hidden", false);
    });
}
