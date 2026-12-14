// Use jQuery to connect the print button to the browser's print dialog.
if (window.jQuery) {
    $("#print-page").prop("hidden", false).on("click", function () {
        window.print();
    });
}
