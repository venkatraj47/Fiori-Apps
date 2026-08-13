sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], (UIComponent, JSONModel) => {
    "use strict";

    return UIComponent.extend("app.sap.processorder.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // var oModel = new JSONModel();
            //  oModel.loadData("model/mockdata/chemicalData.json");
            // this.setModel(oModel);

            // enable routing
            this.getRouter().initialize();
        }
//         init() {
//     UIComponent.prototype.init.apply(this, arguments);
//     this.getRouter().initialize();
// }
    });
});