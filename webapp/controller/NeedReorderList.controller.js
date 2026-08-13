sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend(
        "app.sap.processorder.controller.NeedReorderList",
        {

            onInit: function () {

                // this.getOwnerComponent()
                //     .getRouter()
                //     .getRoute("ProcessOrderList")
                //     .attachPatternMatched(
                //         this._onMatched,
                //         this
                //     );
            },
            onNavBack: function () {

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteHome");
            }
        }
    );
});