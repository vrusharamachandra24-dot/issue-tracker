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
