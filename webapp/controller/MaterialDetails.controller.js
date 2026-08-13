sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("app.sap.processorder.controller.MaterialDetails", {

        onInit: function () {

            var oRouter = this.getOwnerComponent().getRouter();

            oRouter.getRoute("RouteMaterialDetails")
                .attachPatternMatched(this._onObjectMatched, this);
        },
        _onObjectMatched: function (oEvent) {

            var sChemicalId = oEvent.getParameter("arguments").chemicalId;

            var sPath = "ChemicalData>/processOrders/" + sChemicalId;

            this.getView().bindElement({
                path: sPath
            });
        },
        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("RouteHome");
        },
        getStatusState: function (sStatus) {

            if (sStatus === "Available") {
                return "Success";
            }

            if (sStatus === "Low Stock") {
                return "Warning";
            }

            if (sStatus === "Out Of Stock") {
                return "Error";
            }

            return "None";
        },
        onMaterialSelect: function(oEvent){

        var oMaterial =
            oEvent.getSource()
            .getBindingContext("ChemicalData")
            .getObject();

        var oSelectedModel =
            new sap.ui.model.json.JSONModel(oMaterial);

        this.getView().setModel(
            oSelectedModel,
            "SelectedMaterial"
        );
        this.byId("materialPanel").setVisible(true);
    }
    });
});