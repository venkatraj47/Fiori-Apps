sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/viz/ui5/controls/common/feeds/FeedItem"
], function (Controller, JSONModel, FeedItem) {
    "use strict";

    return Controller.extend(
        "app.sap.processorder.controller.ChemicalDetails",
        {

            onInit: function () {

                this.getOwnerComponent()
                    .getRouter()
                    .getRoute("ChemicalDetails")
                    .attachPatternMatched(
                        this._onObjectMatched,
                        this
                    );
            },

            _onObjectMatched: function (oEvent) {

                var sMaterialId =
                    oEvent.getParameter("arguments")
                        .materialId;

                var oChemicalModel =
                    this.getOwnerComponent()
                        .getModel("ChemicalData");

                var aOrders =
                    oChemicalModel.getProperty("/processOrders");

                var oSelectedChemical = null;

                aOrders.forEach(function (oOrder) {

                    oOrder.Materials.forEach(function (oMaterial) {

                        if (oMaterial.MaterialId === sMaterialId) {
                            oSelectedChemical = oMaterial;
                        }

                    });

                });

                if (oSelectedChemical) {

                    this.getView().setModel(
                        new JSONModel(oSelectedChemical),
                        "SelectedChemical"
                    );

                    console.log(oSelectedChemical);
                }
                var oVizFrame = this.byId("weeklyUsageChart");

if (oVizFrame.getFeeds().length === 0) {

    oVizFrame.addFeed(
        new FeedItem({
            uid: "valueAxis",
            type: "Measure",
            values: ["Quantity"]
        })
    );

    oVizFrame.addFeed(
        new FeedItem({
            uid: "categoryAxis",
            type: "Dimension",
            values: ["Week"]
        })
    );
}

            },

            onNavBack: function () {

                history.go(-1);

            }

        }
    );
});