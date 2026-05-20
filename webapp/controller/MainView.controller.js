sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("day1exercise1.controller.MainView", {
        onInit() {
        },
        
        onClear: function () {
            this.byId("nameInput").setValue("");
            this.byId("streetInput").setValue("");
            this.byId("numberInput").setValue("");
            this.byId("zipInput").setValue("");
            this.byId("cityInput").setValue("");
            this.byId("countrySelect").setSelectedKey("");
        } 

    });
});