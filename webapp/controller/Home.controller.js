sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("app.sap.processorder.controller.Home", {
        onInit() {
            var oModel = new JSONModel();

            oModel.loadData(sap.ui.require.toUrl("app/sap/processorder/model/mockdata/chemicalData.json"));
            this.getView().setModel(oModel);
        },
         onOrderPress: function (oEvent) {

            var oItem = oEvent.getParameter("listItem") || oEvent.getSource();

            var sPath = oItem.getBindingContext().getPath(); // e.g. "/Chemicals/0"

            var aParts = sPath.split("/");
            var sChemicalId = aParts[aParts.length - 1];

            var oRouter = this.getOwnerComponent().getRouter();

            oRouter.navTo("RouteMaterialDetails", {
                chemicalId: sChemicalId
            });
        },
        // onProcessOrderTilePress: function () {

        // this.getOwnerComponent()
        //     .getRouter()
        //     .navTo("ProcessOrderList", {
        //         filter: "ALL"
        //     });
        // },
        onStockAvailableTilePress: function () {

            this.getOwnerComponent()
                .getRouter()
                .navTo("StockAvailableList", {
                    filter: "AVAILABLE"
                });
        },
        onNeedReorderTilePress: function () {

            this.getOwnerComponent()
                .getRouter()
                .navTo("NeedReorderList", {
                    filter: "REORDER"
                });
        }
 
    });
});