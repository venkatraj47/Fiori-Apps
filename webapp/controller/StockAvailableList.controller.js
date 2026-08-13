sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("app.sap.processorder.controller.StockAvailableList", {

        onInit: function () {

            var oChemicalModel = this.getOwnerComponent().getModel("ChemicalData");

            var aOrders = oChemicalModel.getProperty("/processOrders");

            var aMaterials = [];
            var iAvailable = 0;
            var iLowStock = 0;
            var iOutOfStock = 0;

            aOrders.forEach(function (oOrder) {

                if (oOrder.Materials) {

                    oOrder.Materials.forEach(function (oMaterial) {

                        oMaterial.OrderId = oOrder.OrderId;
                        oMaterial.OrderName = oOrder.OrderName;

                        aMaterials.push(oMaterial);

                        // Status Counts
                        if (oMaterial.Stock === 0) {
                            iOutOfStock++;
                        }
                        else if (oMaterial.Stock <= oMaterial.ReorderLevel) {
                            iLowStock++;
                        }
                        else {
                            iAvailable++;
                        }

                    });
                }

            });

            // Store original materials for filtering
            this._allMaterials = aMaterials;

            var oMaterialModel = new JSONModel({
                filteredMaterials: aMaterials,
                summary: {
                    available: iAvailable,
                    lowStock: iLowStock,
                    outOfStock: iOutOfStock
                }
            });

            this.getView().setModel(oMaterialModel, "Materials");
        },

        // Available Materials
        onAvailablePress: function () {

            var aFiltered = this._allMaterials.filter(function (oMaterial) {

                return oMaterial.Stock > oMaterial.ReorderLevel;

            });

            this.getView()
                .getModel("Materials")
                .setProperty("/filteredMaterials", aFiltered);
        },

        // Low Stock Materials
        onLowStockPress: function () {

            var aFiltered = this._allMaterials.filter(function (oMaterial) {

                return oMaterial.Stock > 0 &&
                       oMaterial.Stock <= oMaterial.ReorderLevel;

            });

            this.getView()
                .getModel("Materials")
                .setProperty("/filteredMaterials", aFiltered);
        },

        // Out Of Stock Materials
        onOutOfStockPress: function () {

            var aFiltered = this._allMaterials.filter(function (oMaterial) {

                return oMaterial.Stock === 0;

            });

            this.getView()
                .getModel("Materials")
                .setProperty("/filteredMaterials", aFiltered);
        },

        // Show All Materials
        onShowAllPress: function () {

            this.getView()
                .getModel("Materials")
                .setProperty("/filteredMaterials", this._allMaterials);
        },

        // Material Click
        onChemicalSelect: function (oEvent) {

    var oItem = oEvent.getParameter("listItem");

    var oData = oItem
        .getBindingContext("Materials")
        .getObject();

        
    this.getOwnerComponent()
        .getRouter()
        .navTo("ChemicalDetails", {
            materialId: oData.MaterialId
        });
},
        onNavBack: function () {

                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteHome");
            },

    });
});